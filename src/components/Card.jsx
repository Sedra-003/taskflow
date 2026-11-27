import TaskItem from "./TaskItem";

function Card({ title, children }) {
    return (
        <section className="card">
            <h2 className="card-title">{title}</h2>
            <div className="card-body">
                {children}
            </div>
        </section>
    );
}

// Utilisation : n'impporte quel contenu peut etre injecté
<Card title="Mes taches">
    <ul className="task-list">
        <TaskItem title="Coder la TP React" />
    </ul>
</Card>

export default Card;
