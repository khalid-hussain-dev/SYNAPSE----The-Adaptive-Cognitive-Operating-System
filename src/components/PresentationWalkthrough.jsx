import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Brain,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Database,
  Flame,
  Gauge,
  HeartPulse,
  Info,
  Layers3,
  Lightbulb,
  LineChart,
  MousePointerClick,
  Network,
  Presentation,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

/* ─────────────────────────────────── DATA ─────────────────────────────────── */

const SLIDES = [
  { id: 'title',    label: 'Abstract',      icon: Presentation },
  { id: 'problem',  label: 'The Problem',   icon: AlertTriangle },
  { id: 'hci',      label: 'HCI Principles',icon: Brain },
  { id: 'arch',     label: 'Architecture',  icon: Layers3 },
  { id: 'ai',       label: 'AI Flow',       icon: BrainCircuit },
  { id: 'eval',     label: 'Evaluation',    icon: ClipboardCheck },
];

const HCI_PRINCIPLES = [
  {
    label: 'Cognitive Load Theory',
    author: 'Sweller, 1988',
    icon: Brain,
    color: '#2dd4bf',
    detail:
      'SYNAPSE minimises extraneous cognitive load by dynamically collapsing secondary panels, expanding the active task, and reducing visual density as interactions increase.',
  },
  {
    label: "Nielsen's Usability Heuristics",
    author: 'Nielsen, 1994',
    icon: CheckCircle2,
    color: '#f4b942',
    detail:
      'Visibility of system status is maintained at all times via the live top-bar metrics, mode pills, and the status strip. Flexibility is provided through both the mode drawer and command bar.',
  },
  {
    label: 'Affective Computing',
    author: 'Picard, 1997',
    icon: HeartPulse,
    color: '#fb7185',
    detail:
      'Calm Mode represents an emotionally responsive interface state: slower animations, softer colour tones, and reduced widget count respond to inferred stress signals from high task-switching behaviour.',
  },
  {
    label: 'Information Foraging Theory',
    author: 'Pirolli & Card, 1999',
    icon: Lightbulb,
    color: '#a78bfa',
    detail:
      'Presentation Mode strengthens "information scent" by arranging content as narrative-sequenced visual cards. In Focus Mode the active task card is visually amplified to reduce foraging cost.',
  },
  {
    label: 'Human-Centered AI',
    author: 'Shneiderman, 2022',
    icon: Shield,
    color: '#38c8ff',
    detail:
      'The DeepSeek cognitive intelligence layer surfaces short, actionable JSON recommendations. It never takes autonomous UI actions — every adaptation is mediated by the Adaptation Engine with the user in control.',
  },
  {
    label: 'Adaptive User Interfaces',
    author: 'AUI Research',
    icon: Activity,
    color: '#f97316',
    detail:
      "Each of the six workspace modes (Study, Focus, Deep Work, Creative, Calm, Presentation) restructures the layout density, colour accent, canvas tiles, and interaction affordances to match the user's current cognitive need.",
  },
];

const ARCH_LAYERS = [
  {
    index: '01',
    label: 'UI Layer',
    sub: 'React · Tailwind CSS · Framer Motion',
    icon: Presentation,
    color: '#38c8ff',
    detail: 'Renders the adaptive dashboard, login screen, morphing canvas, and all interactive components.',
  },
  {
    index: '02',
    label: 'Interaction Engine',
    sub: 'State management · Behaviour tracking',
    icon: MousePointerClick,
    color: '#f4b942',
    detail: 'Captures mode switches, task activations, completions, and command-bar actions. Computes live cognitive load from interaction signal.',
  },
  {
    index: '03',
    label: 'Cognitive Intelligence Layer',
    sub: 'DeepSeek API · JSON contract',
    icon: BrainCircuit,
    color: '#a78bfa',
    detail: 'Receives session payload, calls DeepSeek Chat Completions, and returns deterministic structured JSON containing focus level, load rating, and UI-change recommendations.',
  },
  {
    index: '04',
    label: 'Adaptation Engine',
    sub: 'Mode engine · Layout control',
    icon: Flame,
    color: '#fb7185',
    detail: 'Consumes AI signals and interaction metrics to trigger mode switches, widget visibility changes, animation intensity, and colour theme transitions.',
  },
  {
    index: '05',
    label: 'Data Layer',
    sub: 'localStorage · Session snapshots',
    icon: Database,
    color: '#2dd4bf',
    detail: 'Persists active mode, tasks, metrics, and evaluation snapshots across page refreshes using a lightweight custom useLocalStorage hook.',
  },
];

const JSON_LINES = [
  { k: '"source"',              v: '"deepseek"',                  c: 'aqua'   },
  { k: '"focus_level"',         v: '"stable | variable | low"',   c: 'amber'  },
  { k: '"cognitive_load"',      v: '"balanced | moderate | high"', c: 'amber'  },
  { k: '"recommendation"',      v: '"maintain_focus_mode"',       c: 'teal'   },
  { k: '"reduce_widgets"',      v: 'false',                       c: 'coral'  },
  { k: '"increase_focus_panel"',v: 'true',                        c: 'coral'  },
  { k: '"reduce_motion"',       v: 'false',                       c: 'coral'  },
  { k: '"insight"',             v: '"One short actionable sentence."', c: 'sky' },
];

/* ─────────────────────────────── SUB-SLIDES ───────────────────────────────── */

function SlideTitle() {
  return (
    <div className="pres-slide pres-title-slide">
      <div className="pres-title-badge">
        <Sparkles size={15} /> HCI Course Project · Prototype
      </div>

      <h1 className="pres-hero-heading">SYNAPSE</h1>
      <p className="pres-hero-sub">The Adaptive Cognitive Operating System</p>

      <p className="pres-abstract">
        Modern productivity tools are <strong>static, fragmented, and cognitively overloaded</strong>.
        Users are forced to adapt to systems. SYNAPSE inverts this relationship — it is an
        intelligent workspace that continuously restructures its interface based on user behaviour,
        cognitive load, emotional signals, and selected working mode.
      </p>

      <div className="pres-pill-row">
        {['React + Vite', 'Framer Motion', 'DeepSeek API', 'Node.js Proxy', 'localStorage'].map((t) => (
          <span key={t} className="pres-pill">{t}</span>
        ))}
      </div>

      <div className="pres-claim-grid">
        {[
          { icon: Brain,       label: 'Adapts to cognitive load' },
          { icon: HeartPulse,  label: 'Responds to emotional state' },
          { icon: BrainCircuit,label: 'AI-driven recommendations' },
          { icon: Activity,    label: '6 workspace modes' },
          { icon: ClipboardCheck, label: 'HCI evaluation panel' },
          { icon: Shield,      label: 'Human-centred AI design' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="pres-claim-card">
            <Icon size={20} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideProblem() {
  const rows = [
    ['Static interface design',    'All users get identical UI regardless of workload',          'Workspace modes restructure layout per cognitive need'],
    ['Cognitive overload',         'Excessive information density causes decision fatigue',       'Adaptive density & widget collapsing reduce visual noise'],
    ['Fragmented workflows',       'Users switch between calendar, notes, tasks, focus apps',    'Single adaptive environment consolidates all context'],
    ['No emotional adaptation',    'Systems ignore stress, burnout, and motivation fluctuations','Calm Mode infers stress and softens UI intensity'],
    ['Manual accessibility',       'Accessibility features are static toggles',                  'Adaptive modes automatically reduce motion & density'],
    ['AI as chatbot',              'AI inserts itself as conversational interruption',            'AI surfaces as a silent contextual intelligence layer'],
  ];

  return (
    <div className="pres-slide">
      <div className="pres-slide-label"><AlertTriangle size={15} /> The Problem Space</div>
      <h2 className="pres-slide-heading">Why existing tools fall short</h2>
      <p className="pres-slide-desc">
        Current productivity ecosystems (Notion, Trello, Google Workspace) suffer from
        a fundamental design assumption: one static layout for all users, all contexts, all states of mind.
      </p>

      <div className="pres-compare-table">
        <div className="pres-compare-header">
          <span className="pres-col-label neg">Problem</span>
          <span className="pres-col-label neg">Root cause</span>
          <span className="pres-col-label pos">SYNAPSE solution</span>
        </div>
        {rows.map(([prob, cause, sol]) => (
          <div className="pres-compare-row" key={prob}>
            <span className="pres-compare-problem">{prob}</span>
            <span className="pres-compare-cause">{cause}</span>
            <span className="pres-compare-sol"><ChevronRight size={13} />{sol}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideHCI() {
  const [active, setActive] = useState(0);
  const p = HCI_PRINCIPLES[active];
  const Icon = p.icon;

  return (
    <div className="pres-slide">
      <div className="pres-slide-label"><Brain size={15} /> HCI Grounding</div>
      <h2 className="pres-slide-heading">Six theoretical foundations</h2>
      <p className="pres-slide-desc">
        Every design decision in SYNAPSE maps to an established HCI principle. Click a card to explore the connection.
      </p>

      <div className="pres-hci-layout">
        <div className="pres-hci-grid">
          {HCI_PRINCIPLES.map((pr, i) => {
            const Ic = pr.icon;
            return (
              <button
                type="button"
                key={pr.label}
                className={`pres-hci-card ${i === active ? 'active' : ''}`}
                style={{ '--card-accent': pr.color }}
                onClick={() => setActive(i)}
              >
                <Ic size={20} />
                <strong>{pr.label}</strong>
                <span>{pr.author}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="pres-hci-detail"
            key={active}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.28 }}
            style={{ '--card-accent': p.color }}
          >
            <Icon size={30} />
            <strong>{p.label}</strong>
            <em>{p.author}</em>
            <p>{p.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SlideArchitecture() {
  const [hover, setHover] = useState(null);

  return (
    <div className="pres-slide">
      <div className="pres-slide-label"><Layers3 size={15} /> System Architecture</div>
      <h2 className="pres-slide-heading">Five adaptive layers</h2>
      <p className="pres-slide-desc">
        SYNAPSE is composed of five vertically integrated layers. Each layer feeds into the next, forming a closed cognitive feedback loop.
      </p>

      <div className="pres-arch-stack">
        {ARCH_LAYERS.map((layer, i) => {
          const Icon = layer.icon;
          const isHovered = hover === i;
          return (
            <motion.div
              key={layer.index}
              className="pres-arch-layer"
              style={{ '--layer-color': layer.color }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              animate={{ scale: isHovered ? 1.015 : 1 }}
              transition={{ duration: 0.18 }}
            >
              <div className="pres-arch-index">{layer.index}</div>
              <Icon size={20} />
              <div className="pres-arch-info">
                <strong>{layer.label}</strong>
                <span>{layer.sub}</span>
                <AnimatePresence>
                  {isHovered && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      {layer.detail}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              {i < ARCH_LAYERS.length - 1 && (
                <div className="pres-arch-arrow"><ArrowRight size={14} /></div>
              )}
            </motion.div>
          );
        })}
      </div>

      <p className="pres-arch-hint"><Info size={13} /> Hover a layer to see its role.</p>
    </div>
  );
}

function SlideAI() {
  return (
    <div className="pres-slide">
      <div className="pres-slide-label"><BrainCircuit size={15} /> AI Cognitive Flow</div>
      <h2 className="pres-slide-heading">DeepSeek integration strategy</h2>
      <p className="pres-slide-desc">
        The cognitive intelligence layer uses DeepSeek's Chat Completions API to return
        a strictly-typed JSON object. The key design decision: <strong>AI as silent intelligence, not chatbot</strong>.
      </p>

      <div className="pres-ai-layout">
        <div className="pres-ai-flow">
          {[
            { step: '01', label: 'Interaction signals collected', sub: 'Mode switches, task activations, completions, commands', icon: MousePointerClick, color: '#38c8ff' },
            { step: '02', label: 'Session payload assembled', sub: 'Active mode, task list, recent events, metrics snapshot', icon: Network, color: '#f4b942' },
            { step: '03', label: 'Proxy forwards to DeepSeek', sub: 'Node.js backend reads API key securely — never exposed on frontend', icon: Code2, color: '#a78bfa' },
            { step: '04', label: 'Structured JSON returned', sub: 'focus_level · cognitive_load · recommendation · ui_changes · insight', icon: Zap, color: '#2dd4bf' },
            { step: '05', label: 'Adaptation Engine applies changes', sub: 'Mode switch triggered, widgets adjusted, insight surfaced', icon: Flame, color: '#fb7185' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="pres-ai-step" style={{ '--step-color': s.color }}>
                <div className="pres-ai-step-num">{s.step}</div>
                <Icon size={17} />
                <div>
                  <strong>{s.label}</strong>
                  <span>{s.sub}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pres-json-block">
          <div className="pres-json-title">
            <Code2 size={14} /> Expected AI response contract
          </div>
          <div className="pres-json-body">
            <span className="pres-json-brace">{'{'}</span>
            {JSON_LINES.map((line) => (
              <p key={line.k} className={`pres-json-line pres-json-${line.c}`}>
                <span>{line.k}:</span> {line.v}
              </p>
            ))}
            <span className="pres-json-brace">{'}'}</span>
          </div>
          <p className="pres-json-note">
            Local deterministic fallback activates if DeepSeek is unreachable — derived from interaction metrics alone.
          </p>
        </div>
      </div>
    </div>
  );
}

function SlideEvaluation({ metrics, events, tasks, onSnapshot }) {
  const total     = tasks.length || 1;
  const complete  = tasks.filter((t) => t.status === 'complete').length;
  const completion = Math.round((complete / total) * 100);
  const switchPen = metrics.switches * 6;
  const loadPen   = metrics.cognitiveLoad * 0.45;
  const compBoost = metrics.completed * 7;
  const usability = Math.max(12, Math.min(96, Math.round(88 - switchPen - loadPen + compBoost)));

  const loadLabel =
    metrics.cognitiveLoad > 72 ? 'High' : metrics.cognitiveLoad > 48 ? 'Moderate' : 'Balanced';
  const loadColor =
    metrics.cognitiveLoad > 72 ? '#fb7185' : metrics.cognitiveLoad > 48 ? '#f4b942' : '#2dd4bf';

  const cards = [
    { icon: Gauge,            label: 'Cognitive Load',   value: `${metrics.cognitiveLoad}%`,  sub: loadLabel,         color: loadColor },
    { icon: LineChart,        label: 'Interactions',     value: metrics.interactions,          sub: 'total events',    color: '#38c8ff' },
    { icon: Activity,        label: 'Task Switches',    value: metrics.switches,              sub: 'mode / task',     color: '#a78bfa' },
    { icon: CheckCircle2,    label: 'Tasks Completed',  value: metrics.completed,             sub: 'this session',    color: '#2dd4bf' },
    { icon: ClipboardCheck,  label: 'Completion Rate',  value: `${completion}%`,             sub: 'of task backlog', color: '#f4b942' },
    { icon: Sparkles,        label: 'Usability Signal', value: usability,                    sub: '/ 96 max score',  color: '#f97316' },
  ];

  return (
    <div className="pres-slide">
      <div className="pres-slide-label"><ClipboardCheck size={15} /> HCI Evaluation</div>
      <h2 className="pres-slide-heading">Live session telemetry</h2>
      <p className="pres-slide-desc">
        All metrics are computed in real time from your current session. The usability signal
        reflects interaction quality using switching penalty, load penalty, and completion boost.
      </p>

      <div className="pres-eval-grid">
        {cards.map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="pres-eval-card" style={{ '--eval-color': color }}>
            <Icon size={22} />
            <strong>{value}</strong>
            <span>{label}</span>
            <em>{sub}</em>
          </div>
        ))}
      </div>

      <div className="pres-eval-bottom">
        <div className="pres-eval-events">
          <p className="pres-eval-events-label"><Activity size={13} /> Recent interaction events</p>
          {events.slice(0, 4).map((ev) => (
            <p key={ev} className="pres-eval-event-row"><span>›</span>{ev}</p>
          ))}
        </div>

        <div className="pres-eval-rubric">
          {[
            { label: 'Visibility of system status',   met: true },
            { label: 'Cognitive load reduction',       met: metrics.cognitiveLoad < 70 },
            { label: 'Flexibility & efficiency',        met: metrics.switches >= 1 },
            { label: 'Human-centred AI integration',    met: true },
            { label: 'Evaluation readiness',            met: true },
          ].map(({ label, met }) => (
            <div key={label} className={`pres-rubric-row ${met ? 'met' : 'unmet'}`}>
              <CheckCircle2 size={14} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="pres-snapshot-btn"
        onClick={onSnapshot}
      >
        <ClipboardCheck size={16} /> Save Evaluation Snapshot
      </button>
    </div>
  );
}

/* ──────────────────────────────── MAIN COMPONENT ──────────────────────────── */

export function PresentationWalkthrough({ activeTask, metrics, events, tasks, onSnapshot }) {
  const [slide, setSlide] = useState(0);
  const total = SLIDES.length;

  const prev = () => setSlide((s) => Math.max(0, s - 1));
  const next = () => setSlide((s) => Math.min(total - 1, s + 1));

  const renderSlide = () => {
    switch (slide) {
      case 0: return <SlideTitle />;
      case 1: return <SlideProblem />;
      case 2: return <SlideHCI />;
      case 3: return <SlideArchitecture />;
      case 4: return <SlideAI />;
      case 5: return <SlideEvaluation metrics={metrics} events={events} tasks={tasks} onSnapshot={onSnapshot} />;
      default: return <SlideTitle />;
    }
  };

  return (
    <div className="pres-shell">
      {/* Sidebar nav */}
      <nav className="pres-sidebar">
        <div className="pres-sidebar-brand">
          <Presentation size={20} />
          <span>Walkthrough</span>
        </div>
        {SLIDES.map((s, i) => {
          const Icon = s.icon;
          return (
            <button
              type="button"
              key={s.id}
              className={`pres-nav-btn ${i === slide ? 'active' : ''} ${i < slide ? 'done' : ''}`}
              onClick={() => setSlide(i)}
            >
              <Icon size={16} />
              <span>{s.label}</span>
              {i < slide && <CheckCircle2 size={13} className="pres-done-tick" />}
            </button>
          );
        })}
      </nav>

      {/* Main content */}
      <div className="pres-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            className="pres-slide-wrapper"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>

        {/* Bottom nav */}
        <div className="pres-controls">
          <button
            type="button"
            className="pres-ctrl-btn"
            onClick={prev}
            disabled={slide === 0}
            aria-label="Previous slide"
          >
            <ArrowLeft size={16} /> Prev
          </button>

          <div className="pres-dots">
            {SLIDES.map((_, i) => (
              <button
                type="button"
                key={i}
                className={`pres-dot ${i === slide ? 'active' : ''} ${i < slide ? 'done' : ''}`}
                onClick={() => setSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <span className="pres-counter">{slide + 1} / {total}</span>

          <button
            type="button"
            className="pres-ctrl-btn primary"
            onClick={next}
            disabled={slide === total - 1}
            aria-label="Next slide"
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
