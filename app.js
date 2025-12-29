/* logique du choix de l'ordinateur */
function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) +1;
    if (randomNumber === 1) {
        return "rock"
    } 
    else if (randomNumber === 2) {
        return "paper"
    }
    else {
        return "scissors"
    }
}

/* logique du choix de l'humain */

function getHumanChoice() {
    let choix = prompt("What will you play ?");
    let choixmini = choix.toLowerCase();
    if (choixmini !== "rock" && choixmini !== "paper" && choixmini !== "scissors") {
    alert("Wrong input, please Input Rock, Paper or Scissors");
    return getHumanChoice();
    }
    return choixmini;
}

/* button logic */
const button = document.querySelectorAll("button");
button.addEventListener("click", () =>
    function playRound(humanChoice,computerChoice) {
humanScore = 0;

computerScore = 0;
    
const rules = {
"rock": "scissors",
"scissors": "paper",
"paper": "rock",
}
    if (rules[humanChoice] === computerChoice) {
        humanScore++
        alert("You Win!");
    }
    else if (rules[computerChoice] === humanChoice){
        computerScore++
        alert("You Lose!");
    }
    else if (humanChoice === computerChoice) {
        alert("Draw");
    }
}
)

function playGame() {
    


function playRound(humanChoice,computerChoice) {
    if (rules[humanChoice] === computerChoice) {
        humanScore++
        alert("You Win!");
    }
    else if (rules[computerChoice] === humanChoice){
        computerScore++
        alert("You Lose!");
    }
    else if (humanChoice === computerChoice) {
        alert("Draw");
    }
}
for (let i = 1; i <= 5; i++)
    playRound(getHumanChoice(),getComputerChoice())
}

playGameORNOT();

if (humanScore > computerScore) {
    alert ("You Win the game!")
}
else if (computerScore > humanScore) {
    alert ("You Lose the game!")
}
else {
    alert ("It's a Draw!")
}