const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const revealItems = document.querySelectorAll(".reveal");
const year = document.querySelector("#year");

const board = document.querySelector("#signal-board");
const scoreEl = document.querySelector("#signal-score");
const timeEl = document.querySelector("#signal-time");
const statusEl = document.querySelector("#signal-status");
const startButton = document.querySelector("#game-start");
const resetButton = document.querySelector("#game-reset");

const usefulTokens = ["Data", "Insight", "Signal"];
const avoidTokens = ["Noise", "Bias", "Error"];
const allTokens = [...usefulTokens, ...avoidTokens];

let score = 0;
let secondsLeft = 30;
let gameRunning = false;
let spawnTimer = null;
let countdownTimer = null;

if (year) {
  year.textContent = new Date().getFullYear();
}

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  document.body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

function updateGameUI() {
  scoreEl.textContent = score;
  timeEl.textContent = secondsLeft;
}

function clearBoard(message = "Press Start to begin.") {
  board.innerHTML = `<p class="game-placeholder">${message}</p>`;
}

function randomPosition(max) {
  return Math.max(8, Math.floor(Math.random() * Math.max(max - 92, 8)));
}

function spawnToken() {
  if (!gameRunning) return;

  const placeholder = board.querySelector(".game-placeholder");
  if (placeholder) placeholder.remove();

  const label = allTokens[Math.floor(Math.random() * allTokens.length)];
  const isUseful = usefulTokens.includes(label);
  const token = document.createElement("button");
  token.type = "button";
  token.className = `signal-token ${isUseful ? "good" : "bad"}`;
  token.textContent = label;
  token.setAttribute("aria-label", `${label} token`);

  const rect = board.getBoundingClientRect();
  token.style.left = `${randomPosition(rect.width)}px`;
  token.style.top = `${randomPosition(rect.height)}px`;

  token.addEventListener("click", () => {
    if (!gameRunning) return;
    score += isUseful ? 1 : -1;
    if (score < 0) score = 0;
    token.classList.add("clicked");
    updateGameUI();
    window.setTimeout(() => token.remove(), 140);
  });

  board.appendChild(token);

  window.setTimeout(() => {
    if (token.isConnected) token.remove();
  }, 1400);
}

function endGame() {
  gameRunning = false;
  window.clearInterval(spawnTimer);
  window.clearInterval(countdownTimer);
  spawnTimer = null;
  countdownTimer = null;
  statusEl.textContent = "Finished";
  clearBoard(`You found ${score} useful signals.`);
  startButton.disabled = false;
}

function startGame() {
  score = 0;
  secondsLeft = 30;
  gameRunning = true;
  statusEl.textContent = "Running";
  startButton.disabled = true;
  updateGameUI();
  clearBoard("Find the useful signals.");

  spawnTimer = window.setInterval(spawnToken, 650);
  spawnToken();

  countdownTimer = window.setInterval(() => {
    secondsLeft -= 1;
    updateGameUI();
    if (secondsLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function resetGame() {
  gameRunning = false;
  window.clearInterval(spawnTimer);
  window.clearInterval(countdownTimer);
  spawnTimer = null;
  countdownTimer = null;
  score = 0;
  secondsLeft = 30;
  statusEl.textContent = "Ready";
  startButton.disabled = false;
  updateGameUI();
  clearBoard();
}

startButton?.addEventListener("click", startGame);
resetButton?.addEventListener("click", resetGame);
updateGameUI();
