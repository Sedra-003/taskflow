import PriorityBadge from "./PriorityBadge";

function TaskItem({task, onToggle}) {
    const { id, title, priority, done } = task;
    return (
        <li className={`task done ${done ? "task done" : "task"}`}>
        <input
            type="checkbox"
            checked={done}
            onChange={() => onToggle(id)}
            aria-label={`Marquer « ${title}» comme terminée`}/>
        <span className="task-title">{title}</span>
        <PriorityBadge priority={priority} />
        </li>
    );
}

export default TaskItem;