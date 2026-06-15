import { motion } from 'framer-motion';
import { Accessibility, Activity, BrainCircuit, Gauge, LogOut, Menu, Signal } from 'lucide-react';
import { modes } from '../data/synapseData.js';

export function TopBar({ activeMode, metrics, recommendation, userName, isStaticMode, onToggleStaticMode, onMenuToggle, onLogout, onAccessibilityToggle }) {
  const mode = modes[activeMode];
  const Icon = mode.icon;

  return (
    <header className="top-bar">
      <button className="menu-trigger" type="button" onClick={onMenuToggle} aria-label="Open feature menu">
        <Menu size={21} />
      </button>

      <div className="brand-cluster">
        <img src="/dashboard_logo.png" alt="SYNAPSE dashboard logo" />
        <div>
          <strong>SYNAPSE</strong>
          <span>Adaptive Cognitive OS</span>
        </div>
      </div>

      <nav className="system-pills" aria-label="System indicators">
        <motion.span
          className="mode-pill"
          style={{ '--mode-accent': mode.accent }}
          key={activeMode}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Icon size={17} /> {mode.label} Mode
        </motion.span>
        <span>
          <Activity size={16} /> {recommendation.status}
        </span>
        <span>
          <Gauge size={16} /> Load {metrics.cognitiveLoad}%
        </span>
        <span>
          <Signal size={16} /> {metrics.focusMinutes}m focus
        </span>
      </nav>

      <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', marginLeft: 'auto' }}>
        <button
          className="static-toggle-trigger"
          type="button"
          onClick={onToggleStaticMode}
          aria-label={isStaticMode ? "Switch to Adaptive Mode" : "Switch to Static Mode"}
          style={{
            border: `1px solid ${isStaticMode ? 'rgba(239, 68, 68, 0.45)' : 'var(--line)'}`,
            background: isStaticMode ? 'rgba(239, 68, 68, 0.12)' : 'rgba(255, 255, 255, 0.055)',
            borderRadius: '8px',
            padding: '6px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isStaticMode ? '#f87171' : 'var(--ink)',
            marginRight: '12px',
            cursor: 'pointer',
            fontSize: '0.74rem',
            fontWeight: '700',
            transition: 'all 0.15s ease'
          }}
        >
          {isStaticMode ? "A/B: Static UI" : "A/B: Adaptive UI"}
        </button>

        <button
          className="accessibility-trigger"
          type="button"
          onClick={onAccessibilityToggle}
          aria-label="Open accessibility settings"
          style={{
            border: '1px solid var(--line)',
            background: 'rgba(255, 255, 255, 0.055)',
            borderRadius: '8px',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink)',
            marginRight: '12px',
            cursor: 'pointer'
          }}
        >
          <Accessibility size={18} />
        </button>

        <div className="profile-chip" style={{ margin: 0 }}>
          <BrainCircuit size={18} />
          <span>{userName}</span>
        </div>
      </div>

      <button className="logout-trigger" type="button" onClick={onLogout} aria-label="Log out">
        <LogOut size={18} />
      </button>
    </header>
  );
}
