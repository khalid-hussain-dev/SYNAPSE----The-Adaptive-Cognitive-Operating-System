import { useState } from 'react';
import { ClipboardCheck, Download, FileText, Gauge, History, MousePointerClick, HeartHandshake } from 'lucide-react';
import { hciRubric } from '../data/synapseData.js';

const susQuestions = [
  "I think that I would like to use this system frequently.",
  "I found the system unnecessarily complex.",
  "I thought the system was easy to use.",
  "I think that I would need the support of a technical person to use this system.",
  "I found the various functions in this system were well integrated.",
  "I thought there was too much inconsistency in this system.",
  "I would imagine that most people would learn to use this system very quickly.",
  "I found the system very cumbersome to use.",
  "I felt very confident using the system.",
  "I needed to learn a lot of things before I could get going with this system."
];

function getTaskCompletion(tasks) {
  if (!tasks.length) return 0;
  const complete = tasks.filter((task) => task.status === 'complete').length;
  return Math.round((complete / tasks.length) * 100);
}

function getFocusScore(metrics) {
  const switchingPenalty = metrics.switches * 6;
  const loadPenalty = metrics.cognitiveLoad * 0.45;
  const completionBoost = metrics.completed * 7;
  return Math.max(12, Math.min(96, Math.round(88 - switchingPenalty - loadPenalty + completionBoost)));
}

export function EvaluationPanel({
  activeMode,
  events,
  metrics,
  snapshots,
  tasks,
  susAnswers = Array(10).fill(3),
  onSusAnswersChange,
  onSnapshot,
  onExport,
}) {
  const [activeTab, setActiveTab] = useState('metrics');
  const completion = getTaskCompletion(tasks);
  const focusScore = getFocusScore(metrics);

  const calculatedSus = () => {
    let score = 0;
    for (let i = 0; i < 10; i++) {
      const val = susAnswers[i];
      if (i % 2 === 0) {
        score += (val - 1);
      } else {
        score += (5 - val);
      }
    }
    return score * 2.5;
  };

  const getSusGrade = (score) => {
    if (score >= 80.3) return { grade: 'A (Excellent)', color: '#2dd4bf' };
    if (score >= 68) return { grade: 'B/C (Good/Acceptable)', color: '#60a5fa' };
    if (score >= 51) return { grade: 'D (Marginal)', color: '#f59e0b' };
    return { grade: 'F (Unacceptable)', color: '#ef4444' };
  };

  const susScore = calculatedSus();
  const susGrade = getSusGrade(susScore);

  const handleLikertChange = (qIndex, value) => {
    if (onSusAnswersChange) {
      const newAnswers = [...susAnswers];
      newAnswers[qIndex] = value;
      onSusAnswersChange(newAnswers);
    }
  };

  return (
    <section className="panel evaluation-panel">
      <div className="panel-heading">
        <p>HCI Evaluation</p>
        <span>Report-ready evidence</span>
      </div>

      <div className="eval-tabs">
        <button
          type="button"
          className={activeTab === 'metrics' ? 'active' : ''}
          onClick={() => setActiveTab('metrics')}
        >
          Usability Signals
        </button>
        <button
          type="button"
          className={activeTab === 'sus' ? 'active' : ''}
          onClick={() => setActiveTab('sus')}
        >
          SUS Survey
        </button>
      </div>

      {activeTab === 'metrics' ? (
        <>
          <div className="evaluation-score">
            <div>
              <span>Usability signal</span>
              <strong>{focusScore}</strong>
            </div>
            <p>
              Derived from cognitive load, task switching, focus minutes, and completion behavior for
              the current session.
            </p>
          </div>

          <div className="evaluation-grid">
            <article>
              <ClipboardCheck size={18} />
              <span>Task completion</span>
              <strong>{completion}%</strong>
            </article>
            <article>
              <MousePointerClick size={18} />
              <span>Interactions</span>
              <strong>{metrics.interactions}</strong>
            </article>
            <article>
              <Gauge size={18} />
              <span>Cognitive load</span>
              <strong>{metrics.cognitiveLoad}%</strong>
            </article>
            <article>
              <History size={18} />
              <span>Snapshots</span>
              <strong>{snapshots.length}</strong>
            </article>
          </div>

          <div className="rubric-list">
            {hciRubric.map((item) => (
              <article key={item.label}>
                <FileText size={16} />
                <div>
                  <strong>{item.label}</strong>
                  <p>{item.signal}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="sus-survey-container">
          <div className="evaluation-score" style={{ borderColors: 'rgba(96, 165, 250, 0.25)' }}>
            <div>
              <span>Computed SUS Score</span>
              <strong style={{ color: susGrade.color }}>{susScore}</strong>
            </div>
            <p style={{ marginTop: '4px', fontSize: '0.74rem' }}>
              Grade: <strong style={{ color: susGrade.color, fontFamily: 'inherit', fontSize: 'inherit' }}>{susGrade.grade}</strong>
            </p>
          </div>

          <div className="sus-questions-list">
            {susQuestions.map((qText, qIdx) => (
              <div className="sus-q-row" key={qIdx}>
                <p><strong>Q{qIdx + 1}.</strong> {qText}</p>
                <div className="likert-scale">
                  <span>Disagree</span>
                  <div className="likert-buttons">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={susAnswers[qIdx] === num ? 'active' : ''}
                        onClick={() => handleLikertChange(qIdx, num)}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <span>Agree</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="evaluation-actions">
        <button type="button" onClick={onSnapshot}>
          <ClipboardCheck size={16} /> Save Snapshot
        </button>
        <button type="button" onClick={onExport}>
          <Download size={16} /> Export Report
        </button>
      </div>

      {snapshots.length > 0 && (
        <div className="session-history" style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px' }}>
          <h4 style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>Session Snapshots</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '140px', overflowY: 'auto' }}>
            {snapshots.map((snap) => (
              <li key={snap.id} style={{ background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '6px', fontSize: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ color: '#fff' }}>{new Date(snap.createdAt).toLocaleTimeString()}</strong>
                  <span style={{ color: '#60a5fa' }}>SUS: {snap.susScore}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.6)' }}>Mode: {snap.activeMode} | Load: {snap.metrics.cognitiveLoad}%</div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="session-trace">
        <span>Current mode: {activeMode}</span>
        {events.slice(0, 3).map((event) => (
          <p key={event}>{event}</p>
        ))}
      </div>
    </section>
  );
}
