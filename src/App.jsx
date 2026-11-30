import { useState } from "react";
import Header from "./components/Header.jsx";
import TaskItem from "./components/TaskItem.jsx";
import Card from "./components/Card.jsx";
import TaskList from "./components/TaskList.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";
import Compteur from "./components/Compteur.jsx";

const INITIAL_TASKS = [
  { id: "1", title: "Réviser le cours d’IHM", priority: "haute", done: false },
  { id: "2", title: "Coder le TP React", priority: "normale", done: false },
  { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
];

function App() {
  const [theme, setTheme] = useState("light");
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className={theme === "dark" ? "app dark" : "app"}>
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <Button variant="secondary" onClick={toggleTheme}>
        {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
      </Button>

      <Card title="Mes tâches">
        <TaskList tasks={tasks} />
        <ul className="task-list">
          {tasks.map((t) => (
            <TaskItem key={t.id} task={t} onToggle={toggleTask} />
          ))}
        </ul>
      </Card>

      <Footer remaining={remaining} />

      <Card title="Compteur borné (0 à 10)">
        <Compteur />
      </Card>
    </main>
  );
}

export default App;