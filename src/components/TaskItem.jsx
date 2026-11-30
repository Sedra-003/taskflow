import { useState } from "react";
import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const { id, title, priority, done, dueDate } = task;

  // Etet locaux que pour cette ligne
  const [isEditing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function startEditing() {
    setDraft(title);
    setEditing(true);
  }

  function validate() {
    const clean = draft.trim();
    if (clean.length >= 3) {
      onEdit(id, clean); // previnle parent
    }
    setEditing(false);
  }
  function handleKeyDown(e) {
    if (e.key === "Entrer") {
      validate();
    } else if (e.key === "Escape") {
      setEditing(false); //sans enregister
    }
  }
  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(id)}
        aria-label={`Marquer « ${title} » comme terminée`}
      />
      {isEditing ? (
        <input
          className="task-title"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => setEditing(false)}
          maxLength={80}
          autoFocus
          aria-label={`Modifier le titre de « ${title} »`}
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={startEditing}
          title="Double-cliquez pour modifier"
        >
          {title}
        </span>
      )}

      {dueDate && (
        <span style={{ fontSize: ".85rem", color: "var(--muted)" }}>
          Echéance :{" "}
          {new Date(dueDate + "T00:00:00").toLocaleDateString("fr-FR")}
        </span>
      )}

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
