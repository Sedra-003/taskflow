function App() {
  const nomApp = "Taskflow";
  const nbTaches = 3;
  const date =  new Date().toLocaleDateString("fr-FR");
  // Exercice 2.1: affiche heure et bonjouor avant 18h et bonsoir après 18h
  const heure = new Date().getHours();
  const message = heure < 18 ? "Bonjour" : "Bonsoir";
  // Affichage carte de profil(photo, nom, filière)
  const etudiant = {
    nom: "Sedra",
    filiere: "Sérvices Informatiques aux Organisations",
    photo: "/photo.jpg",
  };



  return (
    <main className="App">
      <h1>{nomApp}</h1>
      <p>{message} !</p>
      <p>Il est {heure}</p>
      <p>Nous sommes le {date}.</p>
      <p>Vous avez {nbTaches} tâches à faire.</p>
    </main>
  );
}

export default App;