import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const PORT = Number(process.env.SYNAPSE_API_PORT || 8787);
const DEEPSEEK_URL = 'https://api.deepseek.com/chat/completions';
const MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-v4-flash';

function readApiKey() {
  if (process.env.DEEPSEEK_API_KEY) return process.env.DEEPSEEK_API_KEY.trim();

  const keyFile = join(rootDir, 'DeepSeek API.txt');
  if (!existsSync(keyFile)) return '';
  return readFileSync(keyFile, 'utf8').trim();
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function localFallback(input, reason = 'DeepSeek unavailable') {
  const load = Number(input?.metrics?.cognitiveLoad ?? 42);
  const switches = Number(input?.metrics?.switches ?? 0);
  const mode = input?.activeMode ?? 'study';

  return {
    source: 'local-fallback',
    focus_level: load > 70 ? 'low' : load > 48 ? 'variable' : 'stable',
    cognitive_load: load > 70 ? 'high' : load > 48 ? 'moderate' : 'balanced',
    recommendation: load > 70 || switches > 5 ? 'activate_calm_mode' : `maintain_${mode}_mode`,
    ui_changes: {
      reduce_widgets: load > 62,
      increase_focus_panel: true,
      reduce_motion: load > 70,
    },
    insight:
      load > 70
        ? 'The user is showing overload signals. Simplify the workspace and reduce motion.'
        : 'The current workspace is stable. Keep the active task prominent and monitor switching.',
    reason,
  };
}

async function analyzeWithDeepSeek(input) {
  const apiKey = readApiKey();
  if (!apiKey) return localFallback(input, 'No DeepSeek API key configured');

  const systemPrompt = `You are SYNAPSE, an HCI cognitive intelligence layer. Return strict json only.
Use this exact JSON shape:
{
  "source": "deepseek",
  "focus_level": "stable|variable|low",
  "cognitive_load": "balanced|moderate|high",
  "recommendation": "short_action_key",
  "ui_changes": {
    "reduce_widgets": true,
    "increase_focus_panel": true,
    "reduce_motion": false
  },
  "insight": "one short actionable sentence"
}`;

  const response = await fetch(DEEPSEEK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Analyze this SYNAPSE session as json: ${JSON.stringify(input)}` },
      ],
      response_format: { type: 'json_object' },
      stream: false,
      max_tokens: 420,
    }),
  });

  if (!response.ok) {
    return localFallback(input, `DeepSeek responded with HTTP ${response.status}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) return localFallback(input, 'DeepSeek returned empty content');

  try {
    return { ...JSON.parse(content), source: 'deepseek' };
  } catch {
    return localFallback(input, 'DeepSeek returned non-JSON content');
  }
}

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'synapse-deepseek-proxy', model: MODEL });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/cognitive-analysis') {
    try {
      const payload = await readJson(req);
      const analysis = await analyzeWithDeepSeek(payload);
      sendJson(res, 200, analysis);
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error.message });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`SYNAPSE API proxy listening on http://127.0.0.1:${PORT}`);
});
