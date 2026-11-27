import Header from "./components/Header.jsx";
import TaskItem from "./components/TaskItem.jsx";
import Card from "./components/Card.jsx";
import TaskList from "./components/TaskList.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";

function App() {
  const tasks = [
    {
      id: "1",
      title: "Réviser le cours d’IHM",
      priority: "haute",
      done: false,
    },
    { id: "2", title: "Coder le TP React", priority: "normale", done: false },
    { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
  ];
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <Card title="Mes tâches">
        <TaskList tasks={tasks} />
        <ul className="task-list">
          <TaskItem
            title={tasks[0].title}
            priority={tasks[0].priority}
            done={tasks[0].done}
          />
          <TaskItem
            title={tasks[1].title}
            priority={tasks[1].priority}
            done={tasks[1].done}
          />
          <TaskItem
            title={tasks[2].title}
            priority={tasks[2].priority}
            done={tasks[2].done}
          />
        </ul>
      </Card>

      <Footer remaining={remaining} />

      <div style={{ display: "flex", gap: ".5rem" }}>
        <Button variant="primary" onClick={() => alert("Ajouter")}>
          Ajouter
        </Button>
        <Button variant="secondary" onClick={() => alert("Modifier")}>
          Modifier
        </Button>
        <Button variant="danger" onClick={() => alert("Supprimer")}>
          Supprimer
        </Button>
      </div>
    </main>
  );
}

export default App;