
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
      
/* TML INTERACTIVE STARFIELD */

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let width = window.innerWidth;
let height = window.innerHeight;
let mouse = { x: -1000, y: -1000 };

function resizeStarfield() {
  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(
    180,
    Math.floor((width * height) / 6500)
  );

  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.5 + 0.4,
    speed: Math.random() * 0.25 + 0.08,
    opacity: Math.random() * 0.6 + 0.3,
    vx: 0,
    vy: 0
  }));
}

window.addEventListener("resize", resizeStarfield);

window.addEventListener("mousemove", event => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

window.addEventListener("mouseout", event => {
  if (!event.relatedTarget) {
    mouse.x = -1000;
    mouse.y = -1000;
  }
});

function animateStars() {
  ctx.clearRect(0, 0, width, height);

  stars.forEach(star => {
    // Gentle drifting movement
    star.y -= star.speed;
    star.x += Math.sin(star.y * 0.01) * 0.12;

    // Wrap around screen
    if (star.y < -5) {
      star.y = height + 5;
      star.x = Math.random() * width;
    }

    // Move stars away from the cursor
    const dx = star.x - mouse.x;
    const dy = star.y - mouse.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const radius = 95;

    if (distance < radius && distance > 0) {
      const force = (radius - distance) / radius;
      star.vx += (dx / distance) * force * 0.7;
      star.vy += (dy / distance) * force * 0.7;
    }

    star.x += star.vx;
    star.y += star.vy;

    // Slowly return to normal movement
    star.vx *= 0.94;
    star.vy *= 0.94;

    // Draw star
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(235, 218, 180, ${star.opacity})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = "#d8bd83";
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  requestAnimationFrame(animateStars);
}

resizeStarfield();
animateStars();

// SHOOTING STAR WHEN CLICKING

window.addEventListener("click", event => {
  // Ignore clicks on buttons and interactive links
  if (event.target.closest("a, button, input, textarea, select")) {
    return;
  }

  const shootingStar = document.createElement("div");
  shootingStar.className = "shooting-star";

  shootingStar.style.left = event.clientX + "px";
  shootingStar.style.top = event.clientY + "px";

  document.body.appendChild(shootingStar);

  shootingStar.addEventListener("animationend", () => {
    shootingStar.remove();
  });
});

      card.hidden = !name.includes(search);
    });
  });
}
