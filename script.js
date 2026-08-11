const modeSelect = document.getElementById("match-mode");
const gameStatus = document.getElementById("game-status");
const resetBtn = document.getElementById("reset-btn");

let you;
let yourScore = 0;
let opponent;
let opponentScore = 0;
let choices = ["rock", "paper", "scissors"];
let gameOver = false;

for (let i = 0; i < 3; i++) {
  let choice = document.createElement("img");
  choice.id = choices[i];
  choice.src = choices[i] + ".png";
  choice.addEventListener("click", selectChoice);
  document.getElementById("choices").append(choice);
}

const sounds = {
  click: new Audio("click.mp3"),
  win: new Audio("win.mp3"),
  lose: new Audio("lose.mp3"),
  tie: new Audio("tie.mp3"),
};

function playSound(audio) {
  audio.currentTime = 0; // Reset sound to start if clicked rapidly
  audio
    .play()
    .catch((err) => console.log("Audio play blocked by browser:", err));
}

function targetWins() {
  const totalRounds = parseInt(modeSelect.value);
  return Math.ceil(totalRounds / 2);
}

function selectChoice() {
  if (gameOver) {
    return;
  }
  playSound(sounds.click);
  you = this.id;

  document.getElementById("your-choice").style.display = "inline-block";

  document.getElementById("your-choice").src = you + ".png";

  opponent = choices[Math.floor(Math.random() * 3)];
  document.getElementById("opponent-choice").style.display = "inline-block";
  document.getElementById("opponent-choice").src = opponent + ".png";

  if (you == opponent) {
    gameStatus.textContent = `Round Tied!`;
    playSound(sounds.tie);
  } else {
    if (you == "rock") {
      if (opponent == "scissors") {
        yourScore++;
        gameStatus.textContent = `You win this round! ${you} beats ${opponent}.`;
      }
      if (opponent == "paper") {
        opponentScore++;
        gameStatus.textContent = `You lost this round! ${opponent} beats ${you}.`;
      }
    }
    if (you == "paper") {
      if (opponent == "scissors") {
        opponentScore++;
        gameStatus.textContent = `You lost this round! ${opponent} beats ${you}.`;
      }
      if (opponent == "rock") {
        yourScore++;
        gameStatus.textContent = `You win this round! ${you} beats ${opponent}.`;
      }
    }
    if (you == "scissors") {
      if (opponent == "paper") {
        yourScore++;
        gameStatus.textContent = `You win this round! ${you} beats ${opponent}.`;
      }
      if (opponent == "rock") {
        opponentScore++;
        gameStatus.textContent = `You lost this round! ${opponent} beats ${you}.`;
      }
    }
  }
  document.getElementById("your-score").innerText = yourScore;
  document.getElementById("opponent-score").innerText = opponentScore;

  checkWinner(targetWins());
}

function checkWinner(winsNeeded) {
  if (yourScore >= winsNeeded) {
    gameOver = true;
    gameStatus.textContent = `🏆 Match Over! YOU WON the Best of ${modeSelect.value}!`;
    playSound(sounds.win);
  } else if (opponentScore >= winsNeeded) {
    gameOver = true;
    gameStatus.textContent = `❌ Match Over! Opponent WON the Best of ${modeSelect.value}!`;
    playSound(sounds.lose);
  }
}

function resetMatch() {
  yourScore = 0;
  opponentScore = 0;
  gameOver = false;
  document.getElementById("your-score").textContent = 0;
  document.getElementById("opponent-score").textContent = 0;

  document.getElementById("your-choice").style.display = "none";
  document.getElementById("opponent-choice").style.display = "none";
  document.getElementById("your-choice").removeAttribute("src");
  document.getElementById("opponent-choice").removeAttribute("src");

  gameStatus.textContent = "Choose your move to start!";
}

resetBtn.addEventListener("click", resetMatch);
modeSelect.addEventListener("change", resetMatch);
