import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BrainCircuit,
  ChevronRight,
  Gauge,
  LineChart,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { baseInsights, modes } from '../data/synapseData.js';

function getLoadLabel(load) {
  if (load > 72) return 'High';
  if (load > 48) return 'Moderate';
  return 'Balanced';
}

export function AIInsightPanel({
  activeMode,
  metrics,
  recommendation,
  aiAnalysis,
  isAnalyzing,
  onAnalyze,
  isStaticMode,
}) {
  const [reflection, setReflection] = useState(null);
  const mode = modes[activeMode];
  const loadLabel = getLoadLabel(metrics.cognitiveLoad);

  useEffect(() => {
    if (metrics.interactions === 14 && metrics.switches === 2) {
      setReflection(null);
    }
  }, [metrics]);

  const generateReflection = () => {
    const totalInteractions = metrics.interactions || 1;
    const completed = metrics.completed || 0;
    const efficiency = Math.max(25, Math.min(98, Math.round(((completed * 10 + metrics.focusMinutes * 0.8) / Math.max(1, metrics.switches * 2 + totalInteractions * 0.3)) * 10)));
    
    let risk = 'Low';
    let riskColor = '#2dd4bf';
    if (metrics.switches > 5 && completed < 2) {
      risk = 'High';
      riskColor = '#ef4444';
    } else if (metrics.switches > 3 || completed === 0) {
      risk = 'Moderate';
      riskColor = '#f59e0b';
    }

    let summary = 'Your workspace transitions suggest a balanced approach to task management. Maintain your current active workspace density.';
    if (efficiency > 75) {
      summary = 'Outstanding focus endurance! Immersive Focus states are successfully protecting your cognitive workspace from extraneous load.';
    } else if (risk === 'High') {
      summary = 'High multitasking friction observed. Frequent mode shifts are preventing deep task resolution. Try locking focus mode for 20 minutes.';
    }

    const hciTip = efficiency > 60
      ? 'HCI Principle: Information foraging scents are strong. Navigation costs remain low.'
      : 'HCI Principle: Reduce extraneous load by collapsing secondary panels and drawer views.';

    setReflection({
      efficiency,
      risk,
      riskColor,
      summary,
      hciTip
    });
  };

  const insights =
    metrics.cognitiveLoad > 72
      ? [
          {
            icon: AlertTriangle,
            title: 'Overload warning',
            detail: 'Compress secondary panels and enter Calm Mode for recovery.',
            tone: 'warning',
          },
          ...baseInsights.slice(0, 2),
        ]
      : baseInsights;

  return (
    <aside className="right-rail">
      <section className="panel ai-panel">
        <div className="panel-heading">
          <p>AI Intelligence</p>
          <span>DeepSeek-ready layer</span>
        </div>

        {isStaticMode && (
          <div className="static-warning-banner" style={{
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            borderRadius: '8px',
            padding: '8px 12px',
            marginBottom: '12px',
            color: '#f87171',
            fontSize: '0.74rem',
            lineHeight: '1.4'
          }}>
            <strong>Adaptation Suspended</strong>
            <p style={{ margin: '2px 0 0 0', color: 'rgba(248, 113, 113, 0.8)' }}>Static mode disables dynamic AI interface optimizations.</p>
          </div>
        )}

        <div className="ai-orbit" style={{ '--mode-accent': mode.accent }}>
          <img src="/dashboard_logo.png" alt="" aria-hidden="true" />
          <motion.i
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          <div>
            <BrainCircuit size={24} />
            <strong>{loadLabel}</strong>
            <span>cognitive load</span>
          </div>
        </div>

        <div className="json-preview" aria-label="AI structured output">
          <span>{'{'}</span>
          <p>"source": "{aiAnalysis?.source ?? 'local-demo'}"</p>
          <p>"focus_level": "{aiAnalysis?.focus_level ?? (metrics.cognitiveLoad > 55 ? 'variable' : 'stable')}"</p>
          <p>"recommendation": "{aiAnalysis?.recommendation ?? recommendation.recommendation}"</p>
          <p>
            "reduce_widgets":{' '}
            {String(aiAnalysis?.ui_changes?.reduce_widgets ?? metrics.cognitiveLoad > 68)}
          </p>
          <span>{'}'}</span>
        </div>

        <button 
          className="ai-action" 
          type="button" 
          onClick={onAnalyze} 
          disabled={isAnalyzing || isStaticMode}
          style={{ 
            opacity: isStaticMode ? 0.35 : undefined, 
            cursor: isStaticMode ? 'not-allowed' : undefined,
            background: isStaticMode ? 'rgba(255, 255, 255, 0.05)' : undefined,
            border: isStaticMode ? '1px solid rgba(255, 255, 255, 0.1)' : undefined,
            color: isStaticMode ? 'var(--muted)' : undefined
          }}
        >
          {isAnalyzing ? <Loader2 className="spin" size={17} /> : <Sparkles size={17} />}
          {isAnalyzing ? 'Analyzing' : 'Run AI Analysis'}
        </button>

        {aiAnalysis?.insight && <p className="ai-summary">{aiAnalysis.insight}</p>}
      </section>

      <section className="panel insight-stack">
        <div className="panel-heading">
          <p>Contextual Insights</p>
          <span>Not a chatbot</span>
        </div>
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <motion.article
              className={`insight-card ${insight.tone}`}
              key={insight.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <Icon size={18} />
              <div>
                <strong>{insight.title}</strong>
                <p>{insight.detail}</p>
              </div>
              <ChevronRight size={17} />
            </motion.article>
          );
        })}
      </section>

      <section className="panel reflection-panel">
        <div className="panel-heading">
          <p>Reflection Engine</p>
          <span>Daily productivity summary</span>
        </div>
        
        <button 
          className="reflection-trigger-btn" 
          type="button" 
          onClick={generateReflection}
          style={{
            display: 'inline-flex',
            width: '100%',
            minHeight: '40px',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '8px',
            border: '1px solid rgba(92, 244, 255, 0.3)',
            borderRadius: '10px',
            color: 'var(--aqua)',
            fontWeight: '700',
            fontSize: '0.82rem',
            background: 'rgba(92, 244, 255, 0.08)',
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          <BrainCircuit size={17} /> Generate Daily Reflection
        </button>

        {reflection && (
          <motion.div 
            className="reflection-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              marginTop: '12px',
              border: '1px solid rgba(92, 244, 255, 0.22)',
              borderRadius: '12px',
              padding: '14px',
              background: 'rgba(0, 8, 26, 0.28)',
              display: 'grid',
              gap: '10px'
            }}
          >
            <h4 style={{ margin: 0, fontSize: '0.82rem', color: 'var(--aqua)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Cognitive Reflection Report
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Focus Efficiency:</span>
              <strong style={{ color: 'var(--aqua)' }}>{reflection.efficiency}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
              <span>Procrastination Risk:</span>
              <strong style={{ color: reflection.riskColor }}>{reflection.risk}</strong>
            </div>
            <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--muted)', lineHeight: '1.4', borderTop: '1px solid var(--line)', paddingTop: '8px' }}>
              {reflection.summary}
            </p>
            <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--dim)', fontStyle: 'italic' }}>
              {reflection.hciTip}
            </p>
          </motion.div>
        )}
      </section>

      <section className="panel metrics-panel">
        <div className="metric-row">
          <Gauge size={18} />
          <span>Cognitive load</span>
          <strong>{metrics.cognitiveLoad}%</strong>
        </div>
        <div className="metric-row">
          <LineChart size={18} />
          <span>Interactions</span>
          <strong>{metrics.interactions}</strong>
        </div>
        <div className="metric-row">
          <Sparkles size={18} />
          <span>Completed</span>
          <strong>{metrics.completed}</strong>
        </div>
      </section>
    </aside>
  );
}
