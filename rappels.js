const taches = [
    { id: 1, title: "Réviser", faite: true, priority: "haute" },
    { id: 2, title: "Coder le TP", faite: false },
    { id: 3, title: "Aller à la salle de sport", faite: false },
];

// 1. Titre en majuscules
const majuscules = taches.map(t => t.title.toUpperCase());

// 2. TAbleau sans la d'id 3
const sansTache3 = taches.filter(t => t.id !== 3);

// 3. Tableu avec une tache ajoutée
const avecLire = [...taches, { id: 4, title: "Lire", faite: false }];

// 4. Titre de la tache 1 modifié
const modifie = taches.map(t => t.id === 1 ? { ...t, title: "Réviser le TP" } : t);

// 5. Pourcentage de taches terminees
const pourcentage = Math.round((taches.filter(t => t.faite).length / taches.length) * 100
);

console.log(majuscules);
console.log(sansTache3);
console.log(avecLire);
console.log(modifie);
console.log(pourcentage + " %");
console.log("Original intact :", taches); // doit etre inchangé