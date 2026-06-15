import { useEffect, useState } from 'react';
import { AnimatePresence, motion, Reorder, useMotionValue, useTransform } from 'framer-motion';
import { Brain, Clock, Eye, Layers3, RadioTower, TimerReset } from 'lucide-react';
import { modes, principles, schedule } from '../data/synapseData.js';
import { PresentationWalkthrough } from './PresentationWalkthrough.jsx';

const canvasVariants = {
  study: ['Notes', 'References', 'Tasks', 'Timer'],
  focus: ['Active Task', 'Micro Goal', 'Focus Pulse'],
  deep: ['Active Task', 'Silence Layer'],
  creative: ['Idea Map', 'Signals', 'Drafts', 'Associations'],
  calm: ['Breathing Space', 'Reflection', 'Recovery'],
  presentation: ['Problem', 'System', 'Adaptation', 'Evaluation'],
};

function TiltableTile({ block, index, renderWidgetContent }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Reorder.Item
      value={block}
      className="workspace-tile reorderable-tile"
      as="article"
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      whileDrag={{ scale: 1.04, boxShadow: "0 8px 30px rgba(92,244,255,0.25)", zIndex: 50 }}
    >
      <span className="drag-handle" style={{ cursor: 'grab', display: 'flex', alignItems: 'center', gap: '4px' }}>
        {String(index + 1).padStart(2, '0')} <span>☰</span>
      </span>
      <strong>{block}</strong>
      {renderWidgetContent(block)}
    </Reorder.Item>
  );
}

export function AdaptiveCanvas({ activeMode, activeTask, events, metrics, recommendation, tasks, isStaticMode, onSnapshot }) {
  const mode = isStaticMode ? modes.study : modes[activeMode];
  const blocks = isStaticMode
    ? ['Notes', 'References', 'Tasks', 'Timer', 'Idea Map', 'Breathing Space']
    : (canvasVariants[activeMode] ?? canvasVariants.study);

  const [blocksState, setBlocksState] = useState(blocks);

  useEffect(() => {
    setBlocksState(blocks);
  }, [activeMode, isStaticMode]);

  const renderWidgetContent = (block) => {
    switch (block) {
      case 'Tasks':
      case 'Active Task':
        return (
          <div className="widget-content tasks-widget">
            <strong>Active: {activeTask?.title || 'No active task'}</strong>
            <p className="task-priority">Priority: {activeTask?.priority || 'none'}</p>
            <div className="mini-task-list">
              <span>Queued: {tasks.filter(t => t.status === 'queued').length}</span>
              <span>Complete: {tasks.filter(t => t.status === 'complete').length}</span>
            </div>
          </div>
        );
      case 'Timer':
        return (
          <div className="widget-content timer-widget">
            <span className="live-clock">00:{String(Math.max(0, 59 - (metrics.interactions % 60))).padStart(2, '0')}</span>
            <p>Focus: {metrics.focusMinutes}m elapsed</p>
          </div>
        );
      case 'Breathing Space':
      case 'Focus Pulse':
      case 'Silence Layer':
        return (
          <div className="widget-content breathing-widget">
            <div className="breathing-circle-wrap">
              <div className="breathing-circle" style={{ '--mode-accent': mode.accent }} />
              <p className="breathe-label">Adaptive Pacing</p>
            </div>
          </div>
        );
      case 'Notes':
        return (
          <div className="widget-content notes-widget">
            <ul className="mini-list">
              <li>• HCI Project defense checklist</li>
              <li>• Refactor canvas widgets with React</li>
            </ul>
          </div>
        );
      case 'References':
        return (
          <div className="widget-content references-widget">
            <ul className="mini-list">
              <li>• Sweller, J. (1988) - Cognitive Load</li>
              <li>• Nielsen, J. (1994) - Heuristics</li>
            </ul>
          </div>
        );
      case 'Idea Map':
      case 'Associations':
      case 'Drafts':
        return (
          <div className="widget-content ideas-widget">
            <div className="node-links">
              <span className="node">HCI Design</span>
              <span className="connector">→</span>
              <span className="node">AUI Engine</span>
            </div>
          </div>
        );
      default:
        return <small>Adaptive density controlled by the mode engine.</small>;
    }
  };

  if (activeMode === 'presentation' && !isStaticMode) {
    return (
      <section className="adaptive-canvas presentation-canvas" style={{ '--mode-accent': mode.accent }}>
        <div className="canvas-glow" />
        <PresentationWalkthrough
          activeTask={activeTask}
          metrics={metrics}
          events={events}
          tasks={tasks ?? []}
          onSnapshot={onSnapshot}
        />
      </section>
    );
  }

  return (
    <section className="adaptive-canvas" style={{ '--mode-accent': mode.accent }}>
      <div className="canvas-glow" />
      <div className="canvas-header">
        <div>
          <span>{isStaticMode ? 'Standard Dashboard (A/B Control Group)' : 'Morphing Cognitive Space'}</span>
          <h1>{isStaticMode ? 'Standard Fixed Workspace' : mode.canvasTitle}</h1>
        </div>
        <div className="breathing-indicator">
          <i style={{ background: isStaticMode ? '#ef4444' : undefined }} />
          <p>{isStaticMode ? 'Layout is locked. Adaptive density switches are disabled.' : mode.description}</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <Reorder.Group
          axis="y"
          values={blocksState}
          onReorder={setBlocksState}
          className={`workspace-map ${activeMode} ${isStaticMode ? 'static-layout' : ''}`}
          key={isStaticMode ? 'static' : activeMode}
          style={{ listStyleType: 'none', padding: 0 }}
          as="div"
        >
          <article className="primary-focus" style={{ pointerEvents: 'none' }}>
            <span>Priority expansion</span>
            <h2>{activeTask?.title}</h2>
            <p>{recommendation.summary}</p>
            <div className="focus-meter">
              <i style={{ width: `${100 - metrics.cognitiveLoad}%` }} />
            </div>
          </article>

          {blocksState.map((block, index) => {
            return (
              <TiltableTile key={block} block={block} index={index} renderWidgetContent={renderWidgetContent} />
            );
          })}
        </Reorder.Group>
      </AnimatePresence>

      <div className="canvas-footer">
        <section className="principle-strip">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <div key={principle.label}>
                <Icon size={17} />
                <span>{principle.label}</span>
                <strong>{principle.value}</strong>
              </div>
            );
          })}
        </section>

        <section className="timeline-panel">
          <div className="mini-heading">
            <Clock size={17} />
            <span>Context Flow</span>
          </div>
          {schedule.map((item) => (
            <div className="timeline-row" key={`${item.time}-${item.title}`}>
              <strong>{item.time}</strong>
              <p>{item.title}</p>
              <span>{item.type}</span>
            </div>
          ))}
        </section>

        <section className="event-panel">
          <div className="mini-heading">
            <RadioTower size={17} />
            <span>Interaction Engine</span>
          </div>
          {events.map((event) => (
            <p key={event}>{event}</p>
          ))}
        </section>
      </div>

      <div className="canvas-sensors" aria-label="Adaptive sensors">
        <span>
          <Eye size={16} /> Density {activeMode === 'deep' ? 'minimal' : 'adaptive'}
        </span>
        <span>
          <Layers3 size={16} /> Widgets {blocks.length + 1}
        </span>
        <span>
          <TimerReset size={16} /> Switching {metrics.switches}
        </span>
        <span>
          <Brain size={16} /> AI layer deterministic
        </span>
      </div>
    </section>
  );
}
