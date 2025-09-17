// Select elements
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");
const timerEl = document.getElementById("timer");
const gameArea = document.getElementById("game-area");

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let timeLeft = 15;
let gameRunning = false;
let timerInterval = null;
let dot = null;

// Show stored high score on page load
highScoreEl.textContent = `High Score: ${highScore}`;

// Start game
startBtn.addEventListener("click", () => {
  if (!gameRunning) {
    startGame();
  }
});

// Restart game
restartBtn.addEventListener("click", () => {
  if (!gameRunning) {
    startGame();
  }
});

function startGame() {
  // Reset
  score = 0;
  timeLeft = 15;
  scoreEl.textContent = `Score: ${score}`;
  timerEl.textContent = `Time Left: ${timeLeft}s`;
  gameRunning = true;
  gameArea.innerHTML = "";

  // Button visibility
  startBtn.style.display = "none";
  restartBtn.style.display = "none";

  // Start timer
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  spawnDot();
}

function spawnDot() {
  if (!gameRunning) return;

  // Remove existing dot
  if (dot) {
    dot.remove();
  }

  // Difficulty scaling: dot shrinks as score increases
  // Min size = 20px, Max size = 40px
  let dotSize = Math.max(40 - score * 1.2, 20);

  // Create new dot
  dot = document.createElement("div");
  dot.classList.add("dot");

  dot.style.width = `${dotSize}px`;
  dot.style.height = `${dotSize}px`;

  const maxX = gameArea.clientWidth - dotSize;
  const maxY = gameArea.clientHeight - dotSize;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;

  dot.addEventListener("click", () => {
    if (gameRunning) {
      score++;
      scoreEl.textContent = `Score: ${score}`;
      spawnDot(); // spawn next dot
    }
  });

  gameArea.appendChild(dot);
}

function endGame() {
  gameRunning = false;
  clearInterval(timerInterval);
  if (dot) dot.remove();

  // Update high score if needed
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
    highScoreEl.textContent = `High Score: ${highScore}`;
  }

  // Show final score + Play Again button
  gameArea.innerHTML = `<p style="font-size:1.5rem;">Game Over! Final Score: ${score}</p>`;
  restartBtn.style.display = "inline-block";
}
