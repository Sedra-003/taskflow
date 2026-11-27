import PriorityBadge from "./PriorityBadge";

function TaskItem({ title, priority = "normale", done = false }) {
    return (
        <li className={done ? "task-item done" : "task"}>
            <input type="checkbox" checked={done} readOnly />
            <span className="task-title">{title}</span>
            <PriorityBadge level={priority} />
        </li>
    );
}

export default TaskItem;