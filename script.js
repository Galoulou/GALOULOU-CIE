
const date = new Date();

document.getElementById("date").textContent =
  date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

const buttons = document.querySelectorAll("nav button");
const search = document.getElementById("search");
const articles = document.getElementById("articles");
const empty = document.getElementById("empty");

let selectedCategory = "Tous";

function filterArticles() {
  const query = search.value.toLowerCase();
  const cards = document.querySelectorAll(".article");

  let count = 0;

  cards.forEach(card => {
    const categoryMatch =
      selectedCategory === "Tous" ||
      card.dataset.category === selectedCategory;

    const searchMatch =
      card.textContent.toLowerCase().includes(query);

    const visible = categoryMatch && searchMatch;

    card.style.display = visible ? "block" : "none";

    if (visible) count++;
  });

  empty.style.display = count === 0 ? "block" : "none";
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    filterArticles();
  });
});

search.addEventListener("input", filterArticles);

filterArticles();
