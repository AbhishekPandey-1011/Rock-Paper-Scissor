let you;
let yourScore = 0;
let opponent;
let opponentScore = 0;
let choices = ["rock", "paper", "scissors"];

window.onload = function () {
  for (let i = 0; i < 3; i++) {
    let choice = document.createElement("img");
    choice.id = choices[i];
    choice.src = choices[i] + ".png";
    choice.addEventListener("click", selectChoice);
    document.getElementById("choices").append(choice);
  }
};

function selectChoice() {
  you = this.id;
  document.getElementById("your-choice").src = you + ".png";

  opponent = choices[Math.floor(Math.random() * 3)];
  document.getElementById("opponent-choice").src = opponent + ".png";

  if (you == opponent) {
    yourScore++;
    opponentScore++;
  } else {
    if (you == "rock") {
      if (opponent == "scissors") {
        yourScore++;
      }
      if (opponent == "paper") {
        opponentScore++;
      }
    }
    if (you == "paper") {
      if (opponent == "scissors") {
        opponentScore++;
      }
      if (opponent == "rock") {
        yourScore++;
      }
    }
    if (you == "scissors") {
      if (opponent == "paper") {
        yourScore++;
      }
      if (opponent == "rock") {
        opponentScore++;
      }
    }
  }
  document.getElementById("your-score").innerText = yourScore;
  document.getElementById("opponent-score").innerText = opponentScore;
}
