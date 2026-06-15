import { Code, Briefcase, Mail, Play } from 'lucide-react';
import './Footer.css'; // Let's just inline styles in styles.css or create a new one

export function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-brand">
        <div className="logo-placeholder">S</div>
        <div className="brand-text">
          <strong>SYNAPSE</strong>
          <span>Adaptive Cognitive OS</span>
        </div>
      </div>
      
      <div className="footer-links">
        <a href="https://www.linkedin.com/in/khalid-hussain-dev/" target="_blank" rel="noreferrer">
          <Briefcase size={14} /> LinkedIn
        </a>
        <a href="https://github.com/khalid-hussain-dev" target="_blank" rel="noreferrer">
          <Code size={14} /> GitHub
        </a>
        <a href="https://play.google.com/store/apps/developer?id=13+Dimensions+Studio" target="_blank" rel="noreferrer" style={{ color: '#00e676' }}>
          <Play size={14} /> Play Store
        </a>
        <a href="mailto:sheikhkhalidhussain1234@gmail.com" target="_blank" rel="noreferrer" style={{ color: '#ff5c8d' }}>
          <Mail size={14} /> Email
        </a>
      </div>

      <div className="footer-credits">
        <span>Designed & Built by <a href="https://www.linkedin.com/in/khalid-hussain-dev/" target="_blank" rel="noreferrer">Khalid Hussain</a></span>
        <small>© 2026 13 Dimensions Studio</small>
      </div>
    </footer>
  );
}
