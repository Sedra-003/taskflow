import { useState } from "react";

const Max = 80;

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("normale");
  const [error, setError] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleChange(e) {
    setTitle(e.target.value);
    setError(""); // enlève l'erreur quand on retape dans le titre
  }

  // handleSubmit (et non handleSumbit)
  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    //  on transmet aussi l'échéance
    onAdd(clean, priority, dueDate);
    setTitle("");
    setPriority("normale");
    setDueDate("");
    setError("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-title" className="sr-only">
        Titre de la tâche
      </label>
      <input
        id="task-title"
        value={title}
        onChange={handleChange}
        placeholder="Nouvelle tâche..."
        maxLength={Max}
        aria-invalid={error !== ""}
        aria-describedby={error ? "task-error" : undefined}
      />

      <label htmlFor="task-priority" className="sr-only">
        Priorité
      </label>
      <select
        id="task-priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="basse">Basse</option>
        <option value="normale">Normale</option>
        <option value="haute">Haute</option>
      </select>

      {/* le champ échéance manquait */}
      <label htmlFor="task-date" className="sr-only">
        Échéance
      </label>
      <input
        id="task-date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/** : un seul bouton, désactivé si le titre (sans espaces) est vide */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={title.trim() === ""}
      >
        Ajouter
      </button>

      {/* Compteur : orange au-delà de 70 caractères */}
      <p
        style={{
          width: "100%",
          margin: 0,
          fontSize: ".85rem",
          color: title.length > 70 ? "orange" : "var(--muted)",
        }}
      >
        {title.length} / {Max} caractères
      </p>

      {/*  le message d'erreur n'apparaît qu'une seule fois */}
      {error && (
        <p id="task-error" className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TaskForm;
