
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");
  themeButton.textContent = isLight ? "☾" : "☼";

  localStorage.setItem("tml-theme", isLight ? "light" : "dark");
});

// Keep the selected theme after refreshing.
const savedTheme = localStorage.getItem("tml-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeButton.textContent = "☾";
}

// TML GAME SEARCH

const gameSearch = document.getElementById("gameSearch");

if (gameSearch) {
  gameSearch.addEventListener("input", () => {
    const search = gameSearch.value.toLowerCase();

    document.querySelectorAll(".game-card").forEach(card => {
      const name = card.dataset.name.toLowerCase();
      card.hidden = !name.includes(search);
    });
  });
}
