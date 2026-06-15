import { Check, CircleDot, MoreHorizontal } from 'lucide-react';

export function TaskSystem({ activeTask, tasks, onActivate, onComplete }) {
  return (
    <section className="panel task-system">
      <div className="panel-heading">
        <p>Task System</p>
        <span>Priority aware</span>
      </div>

      <div className="active-task">
        <span>Active task</span>
        <h2>{activeTask?.title}</h2>
        <div className="energy-line">
          <i style={{ width: `${activeTask?.energy ?? 0}%` }} />
        </div>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <article
            className={`task-item ${task.status}`}
            key={task.id}
            onClick={() => onActivate(task.id)}
          >
            <button
              className="icon-button"
              type="button"
              aria-label={`Mark ${task.title} complete`}
              onClick={(event) => {
                event.stopPropagation();
                onComplete(task.id);
              }}
            >
              {task.status === 'complete' ? <Check size={16} /> : <CircleDot size={16} />}
            </button>
            <div>
              <strong>{task.title}</strong>
              <span>
                {task.area} / {task.priority} priority
              </span>
            </div>
            <MoreHorizontal size={18} />
          </article>
        ))}
      </div>
    </section>
  );
}
