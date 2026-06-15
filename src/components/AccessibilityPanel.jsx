import { motion } from 'framer-motion';
import { Accessibility, Contrast, Eye, Type, X, ZapOff } from 'lucide-react';

export function AccessibilityPanel({
  isOpen,
  onClose,
  settings,
  onSettingChange,
}) {
  if (!isOpen) return null;

  return (
    <>
      <motion.button
        className="drawer-scrim"
        type="button"
        aria-label="Close accessibility settings"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        className="accessibility-panel"
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="panel-header">
          <div className="title-row">
            <Accessibility size={20} className="header-icon" />
            <div>
              <span>HCI Principle: Accessibility</span>
              <h2>Adaptive Accessibility</h2>
            </div>
          </div>
          <button className="close-btn" type="button" onClick={onClose} aria-label="Close settings">
            <X size={18} />
          </button>
        </div>

        <p className="panel-desc">
          Unlike static toggles, SYNAPSE dynamically applies global accessibility overrides. Adjust these based on your cognitive load.
        </p>

        <div className="settings-list">
          <div className="setting-row">
            <div className="setting-info">
              <Type size={18} />
              <div>
                <strong>Dyslexia-Friendly Spacing</strong>
                <p>Applies a high-legibility font layout with enhanced letter tracking.</p>
              </div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.dyslexiaFont ? 'active' : ''}`}
              onClick={() => onSettingChange('dyslexiaFont')}
              aria-checked={settings.dyslexiaFont}
              role="switch"
            >
              <i />
            </button>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <Contrast size={18} />
              <div>
                <strong>High Contrast Mode</strong>
                <p>Maximizes readability by switching to extreme contrast color mapping.</p>
              </div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.highContrast ? 'active' : ''}`}
              onClick={() => onSettingChange('highContrast')}
              aria-checked={settings.highContrast}
              role="switch"
            >
              <i />
            </button>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <ZapOff size={18} />
              <div>
                <strong>Reduced Motion</strong>
                <p>Stops UI background pulses, slide transitions, and micro-animations.</p>
              </div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.reducedMotion ? 'active' : ''}`}
              onClick={() => onSettingChange('reducedMotion')}
              aria-checked={settings.reducedMotion}
              role="switch"
            >
              <i />
            </button>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <Eye size={18} />
              <div>
                <strong>Large Typography Scale</strong>
                <p>Enlarges interface headings and controls by 15% to reduce eye strain.</p>
              </div>
            </div>
            <button
              type="button"
              className={`toggle-switch ${settings.textScaleLarge ? 'active' : ''}`}
              onClick={() => onSettingChange('textScaleLarge')}
              aria-checked={settings.textScaleLarge}
              role="switch"
            >
              <i />
            </button>
          </div>
        </div>

        <div className="panel-footer">
          <div className="status-badge">
            <i className="pulse-dot" />
            <span>Accessibility engine active</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
