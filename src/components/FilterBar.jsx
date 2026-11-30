const FILTRERS = [
  { value: "all", label: "Toutes" },
  { value: "active", label: "Actives" },
  { value: "done", label: "Terminées" },
];

function FilterBar({ current, onChange, counts }) {
  return (
    <div calssName="filter" role="group" aria-label="Filtres de tâches">
      {FILTRERS.map((f) => (
        <button
          key={f.value}
          className={f.value === current ? "chip active" : "chip"}
          aria-pressed={f.value === current}
          onClick={() => onChange(f.value)}
        >
          {f.label} ({counts[f.value]})
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
