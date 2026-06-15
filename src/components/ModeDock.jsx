import { motion } from 'framer-motion';
import { modes } from '../data/synapseData.js';

export function ModeDock({ activeMode, onModeChange }) {
  return (
    <section className="panel mode-dock" aria-label="Workspace modes">
      <div className="panel-heading">
        <p>Mode Engine</p>
        <span>States of mind</span>
      </div>
      <div className="mode-list">
        {Object.entries(modes).map(([key, mode]) => {
          const Icon = mode.icon;
          const selected = activeMode === key;

          return (
            <button
              type="button"
              key={key}
              className={selected ? 'mode-button active' : 'mode-button'}
              style={{ '--mode-accent': mode.accent }}
              onClick={() => onModeChange(key)}
            >
              {selected && <motion.i layoutId="activeMode" className="active-mode-glow" />}
              <Icon size={19} />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
