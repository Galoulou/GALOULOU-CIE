
const articles = {
  ukraine: {
    category: "MONDE · CONFLIT",
    title: "Ukraine : une guerre qui dure",
    content: `
      <p>Le 24 février 2022, la Russie a lancé une invasion à grande échelle de l'Ukraine.</p>
      <p>Depuis, les combats continuent dans plusieurs régions du pays. La guerre a provoqué de nombreux déplacements de population et des dégâts importants.</p>
      <p><strong>À retenir :</strong> le conflit a commencé en février 2022 et se poursuit toujours fin 2026.</p>
    `
  },

  eric: {
    category: "FRANCE · MÉTÉO",
    title: "La tempête Éric approche",
    content: `
      <p>La tempête Éric doit traverser une partie de la France le vendredi 1er janvier 2027.</p>
      <p>Des rafales pouvant atteindre 130 km/h sont possibles sur certaines côtes. Dans les terres, le vent pourrait atteindre 90 à 100 km/h.</p>
      <p>De fortes pluies sont également attendues, notamment dans le Sud-Ouest. Six départements sont annoncés en vigilance orange dans le bulletin du 31 décembre au matin : Finistère, Côtes-d'Armor, Manche, Gironde, Dordogne et Corrèze.</p>
      <p><strong>Conseil :</strong> limiter les déplacements et suivre les bulletins météo.</p>
      <p><em>Ce sont des prévisions publiées avant le passage de la tempête.</em></p>
    `
  },

  reveillon: {
    category: "SOCIÉTÉ · NOUVEL AN",
    title: "Un réveillon sous surveillance",
    content: `
      <p>Pour la nuit du 31 décembre, les forces de l'ordre sont mobilisées partout en France afin de sécuriser les festivités du Nouvel An.</p>
      <p>Les contrôles seront renforcés, notamment autour des grands rassemblements.</p>
      <p><strong>Objectif :</strong> permettre à chacun de célébrer le passage à la nouvelle année en sécurité.</p>
    `
  }
};

// Date de l'édition
document.getElementById("date").textContent =
  "JEUDI 31 DÉCEMBRE 2026 · ÉDITION SPÉCIALE";

// Ouvrir un article
const detail = document.getElementById("article-detail");
const detailContent = document.getElementById("detail-content");

document.querySelectorAll(".read-btn").forEach(button => {
  button.addEventListener("click", () => {
    const article = articles[button.dataset.article];

    detailContent.innerHTML = `
      <span class="category">${article.category}</span>
      <h2>${article.title}</h2>
      ${article.content}
    `;

    detail.classList.add("open");
    detail.scrollIntoView({ behavior: "smooth" });
  });
});

// Fermer un article
document.getElementById("close-article").addEventListener("click", () => {
  detail.classList.remove("open");
});

// Filtres des catégories
const navButtons = document.querySelectorAll(".nav-btn");
const cards = document.querySelectorAll(".article-card");

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.filter;

    cards.forEach(card => {
      card.style.display =
        category === "Tous" || card.dataset.category === category
          ? "block"
          : "none";
    });

    checkEmpty();
  });
});

// Recherche
document.getElementById("search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  navButtons.forEach(btn => btn.classList.remove("active"));

  cards.forEach(card => {
    const matches = card.textContent.toLowerCase().includes(query);
    card.style.display = matches ? "block" : "none";
  });

  checkEmpty();
});

// Message si aucun résultat
function checkEmpty() {
  const visible = [...cards].some(card => card.style.display !== "none");

  document.getElementById("empty").style.display =
    visible ? "none" : "block";
}

