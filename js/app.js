import {
  calc,
  getRandomNumber,
  getRandomNumberArray,
  readyRandomNumbers,
} from "./functions.js";

import { mathSigns } from "./constants.js";

import {
  grid,
  correctCountEl,
  wrongCountEl,
  timerEl,
  questionEl,
} from "./html-elements.js";

/* START SCREEN */
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const startBtn = document.getElementById("startBtn");

let correctCount = 0;
let wrongCount = 0;
let timerInterval;

/* START GAME */
startBtn.addEventListener("click", () => {
  const ready = confirm("Are you ready?");
  if (ready) {
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    resetGame();
    generateQuestion();
  }
});

function resetGame() {
  correctCount = 0;
  wrongCount = 0;
  updateCounters();
}

/* GRID */
function clearGrid() {
  grid.innerHTML = "";
}

function createGrid(readyArray, result) {
  clearGrid();

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const index = i * 4 + j;
      const number = readyArray[index];

      const cell = document.createElement("div");
      cell.classList.add(
        "w-20",
        "h-20",
        "flex",
        "items-center",
        "justify-center",
        "text-2xl",
        "font-bold",
        "cursor-pointer",
        "select-none"
      );

      if ((i + j) % 2 === 0) {
        cell.classList.add("bg-yellow-300", "text-blue-600");
      } else {
        cell.classList.add("bg-blue-500", "text-yellow-300");
      }

      cell.textContent = number;

      cell.addEventListener("click", () => {
        const isCorrect = number === result;

        if (isCorrect) {
          correctCount++;
          cell.textContent = "✅";
        } else {
          wrongCount++;
          cell.textContent = "❌";
        }

        updateCounters();

        setTimeout(() => {
          checkGameEnd();
        }, 500);
      });

      grid.appendChild(cell);
    }
  }
}

/* COUNTERS */
function updateCounters() {
  correctCountEl.textContent = correctCount;
  wrongCountEl.textContent = wrongCount;
}

/* GAME END */
function checkGameEnd() {
  clearInterval(timerInterval);

  if (correctCount === 10) {
    alert("🎉 You win!");
    location.reload();
    return;
  }

  if (wrongCount === 10) {
    alert("😢 Game over!");
    location.reload();
    return;
  }

  generateQuestion();
}

/* QUESTION */
function generateQuestion() {
  let a = getRandomNumber(9);
  let b = getRandomNumber(9);
  const sign = mathSigns[getRandomNumber(mathSigns.length)];

  if (sign === "/") {
    while (b === 0 || a < b || a % b !== 0) {
      a = getRandomNumber(9);
      b = getRandomNumber(9);
    }
  }

  const result = calc(`${a} ${sign} ${b}`);
  questionEl.textContent = `${a} ${sign} ${b}`;

  const array = getRandomNumberArray(16, result);
  const readyArray = readyRandomNumbers(array, result);

  createGrid(readyArray, result);
  startTimer();
}

/* TIMER */
function startTimer() {
  let timeLeft = 8;
  timerEl.textContent = `${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      wrongCount++;
      updateCounters();
      checkGameEnd();
    }
  }, 1000);
}
