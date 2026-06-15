import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Brain, CheckCircle2, Command, Info, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { AccessibilityPanel } from './components/AccessibilityPanel.jsx';
import { AdaptiveCanvas } from './components/AdaptiveCanvas.jsx';
import { AIInsightPanel } from './components/AIInsightPanel.jsx';
import { CommandBar } from './components/CommandBar.jsx';
import { EvaluationPanel } from './components/EvaluationPanel.jsx';
import { LoginScreen } from './components/LoginScreen.jsx';
import { ModeDock } from './components/ModeDock.jsx';
import { TaskSystem } from './components/TaskSystem.jsx';
import { TopBar } from './components/TopBar.jsx';
import { Footer } from './components/Footer.jsx';
import { initialTasks, modes } from './data/synapseData.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';

const initialMetrics = {
  interactions: 14,
  switches: 2,
  focusMinutes: 46,
  completed: 1,
  cognitiveLoad: 38,
};

function deriveRecommendation(metrics, activeMode) {
  if (metrics.cognitiveLoad > 72) {
    return {
      status: 'Overload detected',
      recommendation: 'activate_calm_mode',
      summary: 'Task switching is high. SYNAPSE recommends Calm Mode and a compressed widget layout.',
    };
  }

  if (activeMode === 'focus' || activeMode === 'deep') {
    return {
      status: 'Focus protected',
      recommendation: 'maintain_low_density',
      summary: 'The workspace is prioritizing the active task and lowering peripheral noise.',
    };
  }

  return {
    status: 'Adaptive baseline',
    recommendation: 'continue_monitoring',
    summary: 'Behavior is stable. SYNAPSE is keeping all core panels visible for awareness.',
  };
}

export default function App() {
  const [session, setSession] = useLocalStorage('synapse-session', {
    authenticated: false,
    userName: 'Researcher',
  });
  const [activeMode, setActiveMode] = useLocalStorage('synapse-active-mode', 'study');
  const [tasks, setTasks] = useLocalStorage('synapse-tasks', initialTasks);
  const [metrics, setMetrics] = useLocalStorage('synapse-metrics', initialMetrics);
  const [evaluationSnapshots, setEvaluationSnapshots] = useLocalStorage(
    'synapse-evaluation-snapshots',
    [],
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [events, setEvents] = useState([
    'Session restored',
    'Interaction engine listening',
    'Adaptive dashboard initialized',
  ]);

  const [accessibilitySettings, setAccessibilitySettings] = useLocalStorage(
    'synapse-accessibility-settings',
    {
      dyslexiaFont: false,
      highContrast: false,
      reducedMotion: false,
      textScaleLarge: false,
    }
  );
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [suggestedCalm, setSuggestedCalm] = useState(false);
  const [suggestedFocus, setSuggestedFocus] = useState(false);

  const [susAnswers, setSusAnswers] = useLocalStorage('synapse-sus-answers', Array(10).fill(3));
  const [isStaticMode, setIsStaticMode] = useLocalStorage('synapse-static-mode', false);

  const computedSusScore = useMemo(() => {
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
  }, [susAnswers]);

  const activeTask = tasks.find((task) => task.status === 'active') ?? tasks[0];
  const recommendation = useMemo(
    () => deriveRecommendation(metrics, activeMode),
    [activeMode, metrics],
  );

  const logEvent = (message) => {
    setEvents((current) => [message, ...current].slice(0, 5));
  };

  const updateMetrics = (patch) => {
    setMetrics((current) => {
      const next = typeof patch === 'function' ? patch(current) : { ...current, ...patch };
      const calculatedLoad = Math.max(
        18,
        Math.min(92, 28 + next.switches * 7 + next.interactions * 0.45 - next.completed * 5),
      );
      return { ...next, cognitiveLoad: Math.round(calculatedLoad) };
    });
  };

  const handleLogin = (userName) => {
    setSession({ authenticated: true, userName: userName || 'Researcher' });
    logEvent('Identity layer unlocked');
  };

  const handleModeChange = (modeKey) => {
    setActiveMode(modeKey);
    updateMetrics((current) => ({
      ...current,
      interactions: current.interactions + 1,
      switches: current.switches + 1,
    }));
    logEvent(`${modes[modeKey].label} Mode activated`);
  };

  const handleTaskActivate = (taskId) => {
    setTasks((current) =>
      current.map((task) => ({
        ...task,
        status: task.id === taskId ? 'active' : task.status === 'active' ? 'queued' : task.status,
      })),
    );
    updateMetrics((current) => ({
      ...current,
      interactions: current.interactions + 1,
      switches: current.switches + 1,
    }));
    logEvent('Priority task expanded');
  };

  const handleTaskComplete = (taskId) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, status: 'complete', energy: 100 } : task,
      ),
    );
    updateMetrics((current) => ({
      ...current,
      interactions: current.interactions + 1,
      completed: current.completed + 1,
    }));
    logEvent('Task completion rewarded');
  };

  const createEvaluationSnapshot = () => ({
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    activeMode,
    activeTask: activeTask?.title ?? 'No active task',
    metrics,
    taskSummary: {
      total: tasks.length,
      complete: tasks.filter((task) => task.status === 'complete').length,
      active: tasks.filter((task) => task.status === 'active').length,
      queued: tasks.filter((task) => task.status === 'queued').length,
    },
    susScore: computedSusScore,
    susAnswers,
    isStaticMode,
    recentEvents: events,
    aiAnalysis,
  });

  const saveEvaluationSnapshot = () => {
    const snapshot = createEvaluationSnapshot();
    setEvaluationSnapshots((current) => [snapshot, ...current].slice(0, 12));
    logEvent('HCI evaluation snapshot saved');
    return snapshot;
  };

  const exportEvaluationReport = () => {
    const snapshot = saveEvaluationSnapshot();
    const report = {
      project: 'SYNAPSE',
      title: 'Adaptive Cognitive Operating System',
      generatedAt: new Date().toISOString(),
      currentSnapshot: snapshot,
      savedSnapshots: [snapshot, ...evaluationSnapshots].slice(0, 12),
      hciClaims: [
        'The interface adapts to the user rather than forcing the user to adapt.',
        'Mode switching reduces cognitive friction by matching layout density to user state.',
        'AI recommendations are presented as supportive contextual suggestions.',
        'Evaluation data can be used for SUS discussion, cognitive load reflection, and task analysis.',
      ],
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `synapse-hci-evaluation-${Date.now()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    logEvent('Evaluation report exported');
  };

  const requestCognitiveAnalysis = async () => {
    setIsAnalyzing(true);
    logEvent('AI cognitive analysis requested');

    try {
      const response = await fetch('/api/cognitive-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activeMode,
          activeTask,
          metrics,
          recentEvents: events,
          tasks: tasks.map(({ id, title, priority, status }) => ({ id, title, priority, status })),
        }),
      });

      if (!response.ok) throw new Error(`Analysis failed with HTTP ${response.status}`);

      const analysis = await response.json();
      setAiAnalysis(analysis);
      logEvent(
        analysis.source === 'deepseek'
          ? 'DeepSeek analysis applied'
          : 'Local cognitive fallback applied',
      );

      if (analysis?.ui_changes?.reduce_motion || analysis?.recommendation === 'activate_calm_mode') {
        setActiveMode('calm');
      }
    } catch (error) {
      setAiAnalysis({
        source: 'client-fallback',
        focus_level: metrics.cognitiveLoad > 60 ? 'variable' : 'stable',
        cognitive_load: metrics.cognitiveLoad > 70 ? 'high' : 'balanced',
        recommendation: 'continue_monitoring',
        ui_changes: {
          reduce_widgets: false,
          increase_focus_panel: true,
          reduce_motion: false,
        },
        insight: 'The AI proxy is not reachable, so SYNAPSE kept the local adaptive layer active.',
        reason: error.message,
      });
      logEvent('AI proxy unavailable');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCommand = (command) => {
    const normalized = command.toLowerCase();
    updateMetrics((current) => ({ ...current, interactions: current.interactions + 1 }));

    if (normalized.includes('calm') || normalized === 'simplify') {
      setActiveMode('calm');
      logEvent('Calm simplification applied');
      return;
    }

    if (normalized.includes('deep') || normalized === 'pulse') {
      setActiveMode('deep');
      logEvent('Deep work pulse started');
      return;
    }

    if (normalized.includes('present')) {
      setActiveMode('presentation');
      logEvent('Presentation narrative prepared');
      return;
    }

    if (normalized === 'reset') {
      setMetrics(initialMetrics);
      setTasks(initialTasks);
      setActiveMode('study');
      setAiAnalysis(null);
      setEvaluationSnapshots([]);
      setSuggestedCalm(false);
      setSuggestedFocus(false);
      setToast(null);
      setSusAnswers(Array(10).fill(3));
      setIsStaticMode(false);
      logEvent('Demo session reset');
      return;
    }

    if (normalized === 'insight' || normalized.includes('analyze')) {
      requestCognitiveAnalysis();
      return;
    }

    if (normalized === 'snapshot' || normalized.includes('evaluation')) {
      saveEvaluationSnapshot();
      return;
    }

    if (normalized.includes('export') || normalized.includes('report')) {
      exportEvaluationReport();
      return;
    }

    logEvent(command.length > 18 ? `${command.slice(0, 18)}... logged` : `${command} logged`);
  };

  // Effect 1: Apply global accessibility styling overrides dynamically
  useEffect(() => {
    const body = document.body;
    body.classList.toggle('dyslexia-font', accessibilitySettings.dyslexiaFont);
    body.classList.toggle('high-contrast', accessibilitySettings.highContrast);
    body.classList.toggle('reduced-motion', accessibilitySettings.reducedMotion);
    body.classList.toggle('text-scale-large', accessibilitySettings.textScaleLarge);
  }, [accessibilitySettings]);

  // Effect 2: Behavioral Auto-Suggestion heuristic engine (Emotional UX)
  useEffect(() => {
    if (metrics.cognitiveLoad > 72 && activeMode !== 'calm' && !suggestedCalm) {
      setToast({
        type: 'info',
        title: 'Cognitive load elevated',
        message: 'Estimated cognitive load is high (72%+). We suggest switching to Calm Mode to simplify visual structures.',
        action: () => handleModeChange('calm'),
        actionLabel: 'Switch to Calm',
      });
      setSuggestedCalm(true);
    } else if (metrics.switches > 4 && activeMode !== 'focus' && activeMode !== 'deep' && !suggestedFocus) {
      setToast({
        type: 'warning',
        title: 'Frequent context switches',
        message: 'High switching activity detected. Consider activating Focus or Deep Work Mode to lock layout density.',
        action: () => handleModeChange('focus'),
        actionLabel: 'Switch to Focus',
      });
      setSuggestedFocus(true);
    }
  }, [metrics.cognitiveLoad, metrics.switches, activeMode, suggestedCalm, suggestedFocus]);

  // Toast Auto-Dismiss Timer
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 8000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Effect 3: Auto AI Analysis Trigger
  useEffect(() => {
    if (metrics.interactions > 0 && metrics.interactions % 8 === 0) {
      requestCognitiveAnalysis();
    }
  }, [metrics.interactions]);

  // Effect 4: Inactivity Detection (Idle State)
  useEffect(() => {
    let timeoutId;
    
    const resetIdleTimer = () => {
      clearTimeout(timeoutId);
      // Set to 2 minutes (120000ms), but let's use 30 seconds for easier demoing if needed, but the spec says 2 min.
      // Wait, 120000ms is 2 mins.
      timeoutId = setTimeout(() => {
        if (activeMode !== 'calm') {
          logEvent('Inactivity detected. Enabling energy-saving Calm Mode.');
          setActiveMode('calm');
          setToast({
            type: 'info',
            title: 'Idle state detected',
            message: 'You have been inactive for a while. We switched to Calm Mode to reduce cognitive noise.',
            action: () => handleModeChange('study'),
            actionLabel: 'Resume Study',
          });
        }
      }, 120000); // 2 minutes
    };

    // Attach listeners
    window.addEventListener('mousemove', resetIdleTimer);
    window.addEventListener('keydown', resetIdleTimer);
    window.addEventListener('scroll', resetIdleTimer);
    window.addEventListener('click', resetIdleTimer);

    // Initial start
    resetIdleTimer();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetIdleTimer);
      window.removeEventListener('keydown', resetIdleTimer);
      window.removeEventListener('scroll', resetIdleTimer);
      window.removeEventListener('click', resetIdleTimer);
    };
  }, [activeMode, handleModeChange]);

  return (
    <AnimatePresence mode="wait">
      {!session.authenticated ? (
        <LoginScreen key="login" onLogin={handleLogin} />
      ) : (
        <motion.main
          key="dashboard"
          className={`app-shell mode-${activeMode} ${
            (activeMode === 'deep' || activeMode === 'focus') ? 'immersive' : ''
          } ${isStaticMode ? 'static-dashboard' : ''}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <img className="dashboard-watermark" src="/dashboard_logo.png" alt="" aria-hidden="true" />
          <TopBar
            activeMode={activeMode}
            metrics={metrics}
            recommendation={recommendation}
            userName={session.userName}
            isStaticMode={isStaticMode}
            onToggleStaticMode={() => {
              setIsStaticMode((prev) => !prev);
              logEvent(!isStaticMode ? 'Static dashboard A/B layout active' : 'Adaptive layout active');
            }}
            onMenuToggle={() => setDrawerOpen(true)}
            onLogout={() => setSession({ ...session, authenticated: false })}
            onAccessibilityToggle={() => setAccessibilityOpen(true)}
          />

          <AnimatePresence>
            {drawerOpen && (
              <>
                <motion.button
                  className="drawer-scrim"
                  type="button"
                  aria-label="Close feature menu"
                  onClick={() => setDrawerOpen(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
                <motion.aside
                  className="feature-drawer"
                  initial={{ x: -420, opacity: 0.6 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -420, opacity: 0.6 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="drawer-header">
                    <div>
                      <span>Synapse Controls</span>
                      <h2>Adaptive features</h2>
                    </div>
                    <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                      <X size={20} />
                    </button>
                  </div>
                  <ModeDock activeMode={activeMode} onModeChange={handleModeChange} />
                  <TaskSystem
                    activeTask={activeTask}
                    tasks={tasks}
                    onActivate={handleTaskActivate}
                    onComplete={handleTaskComplete}
                  />
                  <EvaluationPanel
                    activeMode={activeMode}
                    events={events}
                    metrics={metrics}
                    snapshots={evaluationSnapshots}
                    tasks={tasks}
                    susAnswers={susAnswers}
                    onSusAnswersChange={setSusAnswers}
                    onSnapshot={saveEvaluationSnapshot}
                    onExport={exportEvaluationReport}
                  />
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          <section className="dashboard-grid">
            <AdaptiveCanvas
              activeMode={activeMode}
              activeTask={activeTask}
              events={events}
              metrics={metrics}
              recommendation={recommendation}
              tasks={tasks}
              isStaticMode={isStaticMode}
              onSnapshot={saveEvaluationSnapshot}
            />

            <AIInsightPanel
              activeMode={activeMode}
              metrics={metrics}
              recommendation={recommendation}
              aiAnalysis={aiAnalysis}
              isAnalyzing={isAnalyzing}
              onAnalyze={requestCognitiveAnalysis}
              isStaticMode={isStaticMode}
            />
          </section>

          <CommandBar onCommand={handleCommand} activeMode={activeMode} />

          <button
            className="floating-menu"
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open feature menu"
          >
            <Menu size={18} />
          </button>

          <button
            className="floating-logout"
            type="button"
            onClick={() => setSession({ ...session, authenticated: false })}
            aria-label="Log out"
          >
            <LogOut size={18} />
          </button>

          <div className="status-strip" aria-label="System status">
            <span>
              <Brain size={15} /> Cognitive load {metrics.cognitiveLoad}%
            </span>
            <span>
              <ShieldCheck size={15} /> Human-centered AI
            </span>
            <span>
              <Command size={15} /> Recommendation: {recommendation.recommendation}
            </span>
            <span>
              <CheckCircle2 size={15} /> Local storage active
            </span>
          </div>

          {/* Accessibility Settings Overlay */}
          <AccessibilityPanel
            isOpen={accessibilityOpen}
            onClose={() => setAccessibilityOpen(false)}
            settings={accessibilitySettings}
            onSettingChange={(settingKey) => {
              setAccessibilitySettings((prev) => ({
                ...prev,
                [settingKey]: !prev[settingKey],
              }));
              logEvent(`Accessibility adapted: ${settingKey}`);
            }}
          />

          {/* Immersive HUD Exit indicator */}
          {(activeMode === 'deep' || activeMode === 'focus') && (
            <div className="immersive-indicator">
              <span>Neural Focus Immersive HUD</span>
              <button type="button" onClick={() => handleModeChange('study')}>
                Exit Immersive
              </button>
            </div>
          )}

          {/* Behavioral Auto-Suggestion Toast overlay */}
          <AnimatePresence>
            {toast && (
              <motion.div
                className="synapse-toast-container"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <div className={`synapse-toast ${toast.type === 'warning' ? 'warning' : 'info'}`}>
                  <div className="toast-icon">
                    {toast.type === 'warning' ? <AlertTriangle size={18} /> : <Info size={18} />}
                  </div>
                  <div className="toast-content">
                    <strong>{toast.title}</strong>
                    <p>{toast.message}</p>
                    {toast.action && (
                      <button
                        type="button"
                        style={{
                          alignSelf: 'flex-start',
                          marginTop: '6px',
                          border: '1px solid rgba(255,255,255,0.2)',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          background: 'rgba(255,255,255,0.08)',
                          cursor: 'pointer',
                          color: '#ffffff'
                        }}
                        onClick={() => {
                          toast.action();
                          setToast(null);
                        }}
                      >
                        {toast.actionLabel}
                      </button>
                    )}
                  </div>
                  <button
                    className="toast-close"
                    type="button"
                    onClick={() => setToast(null)}
                    aria-label="Close notification"
                  >
                    <X size={15} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  );
}
