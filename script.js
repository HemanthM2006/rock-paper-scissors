let wins = 0;
let losses = 0;
let ties = 0;

const items = ["rock", "paper", "scissor"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissor: "✌️"
};

function handleLogic(userChoice, computerChoice, result) {

    document.getElementsByClassName("you-computer")[0].classList.remove("hide");

    document.getElementById("you").textContent = emojis[userChoice];

    document.getElementById("computer").textContent = emojis[computerChoice];

    document.getElementById("current-result").textContent = 
    `Wins: ${wins}, Losses: ${losses}, Ties: ${ties}`;

    document.getElementById("result").innerHTML = result;
}

function winner(userChoice, computerChoice) {
    if (computerChoice === userChoice) {
        ties++;
        handleLogic(userChoice, computerChoice, "Tie");
        return;
    }

    if (
        (userChoice === "rock" && computerChoice === "scissor") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissor" && computerChoice === "paper")
    ) {
        wins++;
        handleLogic(userChoice, computerChoice, "You Win");
    } else {
        losses++;
        handleLogic(userChoice, computerChoice, "You Lose");
    }
}

function getComputerChoice() {
    let randomIndex = Math.floor(Math.random() * items.length);
    let computerChoice = items[randomIndex];
    return computerChoice;
}

document.getElementsByClassName("you-computer")[0].classList.add("hide");

document.getElementById("rock").addEventListener("click", () => {
    winner("rock", getComputerChoice());
})
    
document.getElementById("paper").addEventListener("click", () => {
    winner("paper", getComputerChoice());
})

document.getElementById("scissor").addEventListener("click", () => {
    winner("scissor", getComputerChoice());
})

document.getElementById("reset-result").addEventListener("click", () => {
    wins = 0;
    losses = 0;
    ties = 0;

    document.getElementById("you").textContent = "";
    document.getElementById("computer").textContent = "";
    document.getElementById("result").textContent = "";
    document.getElementById("current-result").textContent =
    `Wins: ${wins}, Losses: ${losses}, Ties: ${ties}`;

    document.getElementsByClassName("you-computer")[0].classList.add("hide");

});
