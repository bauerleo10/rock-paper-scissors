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
humanScore = 0;

computerScore = 0;

const buttons = document.querySelector("#buttons")

document.getElementById("buttons").addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON") {
        const getHumanChoice = (e.target.id);

function playRound(humanChoice,computerChoice) {
    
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
    playRound(getHumanChoice,getComputerChoice())

    function addElement () {
    const newDiv = document.createElement("div");
    newDiv.textContent = `${humanScore} - ${computerScore}`
    document.body.appendChild(newDiv)
    } 
}
addElement()
if (humanScore === 5) {
        alert ("You Win the game !")
    humanScore = 0;

computerScore = 0;}
    else if (computerScore === 5) {
        alert ("You Lose the game !")
        humanScore = 0;

        computerScore = 0;
        }
}
    

)



/* for (let i = 1; i <= 5; i++)

function playGame() {

playGame();

if (humanScore > computerScore) {
    alert ("You Win the game!")
}
else if (computerScore > humanScore) {
    alert ("You Lose the game!")
}
else {
    alert ("It's a Draw!")
}
    */
