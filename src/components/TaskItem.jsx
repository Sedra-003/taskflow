import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task, onToggle }) {
  const { id, title, priority, done } = task;
  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(id)}
        aria-label={`Marquer « ${title} » comme terminée`}
      />
      <span className="task-title">{title}</span>
      <PriorityBadge level={priority} />
      <input placeholder="notee" style={{ width: 90 }} />

      <button
        className="btn-icon"
        onClick={() => onDelete(id)}
        aria-label={`Supprimer « ${title} »`}
        title="Supprimer"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
