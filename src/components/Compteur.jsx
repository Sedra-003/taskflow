import { useState } from "react";

function Compteur() {
  const [nb, setNb] = useState(0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
      <button
        className="btn"
        onClick={() => setNb((n) => n - 1)}
        disabled={nb === 0}
      >
        −
      </button>

      <span
        style={{ color: nb === 10 ? "red" : "inherit", fontWeight: "bold" }}
      >
        {nb}
      </span>

      <button
        className="btn"
        onClick={() => setNb((n) => n + 1)}
        disabled={nb === 10}
      >
        +
      </button>
    </div>
  );
}

export default Compteur;
