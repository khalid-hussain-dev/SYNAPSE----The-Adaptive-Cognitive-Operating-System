import { motion } from 'framer-motion';
import { ArrowRight, Brain, Fingerprint, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin(name.trim());
  };

  return (
    <main className="login-screen">
      <img className="login-watermark" src="/favicon.png" alt="" aria-hidden="true" />
      <section className="login-panel">
        <motion.form
          className="login-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
        >
          <div className="login-copy">
            <span className="system-chip">
              <Brain size={16} /> HCI prototype
            </span>
            <h2>The interface adapts to you.</h2>
            <p>
              Enter the cognitive workspace where tasks, AI insights, and visual density respond
              to behavior in real time.
            </p>
          </div>

          <label className="field-label" htmlFor="userName">
            User identity
          </label>
          <div className="input-wrap">
            <Fingerprint size={19} />
            <input
              id="userName"
              type="text"
              placeholder="Researcher"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <button className="primary-action" type="submit">
            Enter Synapse <ArrowRight size={18} />
          </button>

          <div className="login-metrics" aria-label="Prototype capabilities">
            <span>
              <Sparkles size={15} /> Adaptive modes
            </span>
            <span>Interaction engine</span>
            <span>AI-ready insights</span>
          </div>
        </motion.form>

        <motion.div
          className="login-brand"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="logo-stage">
            <img src="/favicon.png" alt="SYNAPSE logo" />
          </div>
          <div className="brand-caption">
            <p>Adaptive Cognitive OS</p>
            <h1>SYNAPSE</h1>
            <span>Human-computer interaction through adaptive intelligence.</span>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
