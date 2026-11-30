import { useState } from "react";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";
import Compteur from "./components/Compteur.jsx";
import TaskForm from "./components/TaskForm.jsx";

const INITIAL_TASKS = [
  { id: "1", title: "Réviser le cours d’IHM", priority: "haute", done: false },
  { id: "2", title: "Coder le TP React", priority: "normale", done: false },
  { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
];

const PRIORITY_ORDER = { haute: 0, normale: 1, basse: 2 };

function App() {
  const [theme, setTheme] = useState("light");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("none");

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }
  // TP5
  function addTask(title, priority, dueDate) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      dueDate,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  }
  function editTask(id, title) {
    setTasks((prev) => prev.map((t) => (id ? { ...t, title } : t)));
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }
  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  // Données dérivées : calculées à chaque rendu, jamais stockées
  const remaining = tasks.filter((t) => !t.done).length;
  const counts = {
    all: tasks.length,
    active: remaining,
    done: tasks.length - remaining,
  };

  const filtered = tasks.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true,
  );

  // On copie le tableau avant de trier : sort() modifie le tableau d'origine
  const visibleTasks = [...filtered];
  if (sort === "priority") {
    visibleTasks.sort(
      (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
    );
  } else if (sort === "alpha") {
    visibleTasks.sort((a, b) => a.title.localeCompare(b.title, "fr"));
  }

  return (
    <main className={theme === "dark" ? "app dark" : "app"}>
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <Button variant="secondary" onClick={toggleTheme}>
        {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
      </Button>

      <Card title="Mes tâches">
        <TaskForm onAdd={addTask} />
        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="sort">Trier par : </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="none">Ordre d’ajout</option>
            <option value="priority">Priorité (haute d’abord)</option>
            <option value="alpha">Ordre alphabétique</option>
          </select>
        </div>

        <TaskList
          tasks={visibleTasks}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </Card>

      <Footer
        remaining={remaining}
        hasDone={counts.done > 0}
        onClearDone={clearDone}
      />

      <Card title="Compteur borné (0 à 10)">
        <Compteur />
      </Card>
    </main>
  );
}

export default App;
