const gameArea = document.getElementById("game-area");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const modal = document.getElementById("gameOverModal");
const finalScore = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let time = 30;
let gameInterval = null;
let timerInterval = null;

// Start button
startBtn.addEventListener("click", startGame);

// Restart button
restartBtn.addEventListener("click", startGame);

function startGame() {
  // Stop previous intervals
  clearInterval(gameInterval);
  clearInterval(timerInterval);

  // Reset values
  score = 0;
  time = 30;

  scoreEl.innerText = score;
  timeEl.innerText = time;

  // Hide modal
  modal.classList.add("hidden");

  // Hide start button
  startBtn.style.display = "none";

  // Clear old mosquitoes
  gameArea.innerHTML = "";

  // Start spawning
  gameInterval = setInterval(spawnMosquito, 800);

  // Timer
  timerInterval = setInterval(() => {
    time--;
    timeEl.innerText = time;

    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

function spawnMosquito() {
  const mosquito = document.createElement("img");
  mosquito.src = "assets/mosquito.png";
  mosquito.classList.add("mosquito");

  const x = Math.random() * (gameArea.clientWidth - 50);
  const y = Math.random() * (gameArea.clientHeight - 50);

  mosquito.style.left = x + "px";
  mosquito.style.top = y + "px";

  mosquito.addEventListener("click", () => {
    score++;
    scoreEl.innerText = score;
    mosquito.remove();
  });

  gameArea.appendChild(mosquito);

  setTimeout(() => {
    if (mosquito.parentNode) {
      mosquito.remove();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);

  finalScore.innerText = score;

  // Show modal
  modal.classList.remove("hidden");

  // Show start button again
  startBtn.style.display = "inline-block";
}
