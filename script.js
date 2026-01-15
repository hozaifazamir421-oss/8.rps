const choices = ['rock','paper','scissors'];
const displayPlayer = document.getElementById("displayPlayer");
const displayComputer = document.getElementById("displayComputer");
const resultDisplay = document.getElementById("resultDisplay");
let PScore = document.getElementById("PScore");
let CScore = document.getElementById("CScore");
playerscore =0;
computerscore =0 ;

function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random()*3)];
    let result = "";
    if(playerChoice === computerChoice){
        result = "IT'S A TIE !";

    }
    else {
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "scissors")? "YOU WIN!!!":"YOU LOSE!!!";
                break;
            case "paper":
                result = (computerChoice === "rock")? "YOU WIN!!!": "YOU LOSE!!!";
                break;
            case "scissors":
            result = (computerChoice === "paper")? "YOU WIN!!!": "YOU LOSE!!!";
            break;
        }
    }
    displayPlayer.textContent  =`Player: ${playerChoice}`;
    displayComputer.textContent =`Computer: ${computerChoice}`;
    resultDisplay.style.animation = 'none';
resultDisplay.offsetHeight; 
resultDisplay.style.animation = '';
    resultDisplay.textContent = result; 

    resultDisplay.classList.remove("greentxt","redtxt");

    switch(result){
        case "YOU WIN!!!":
            resultDisplay.classList.add("greentxt");
            playerscore++;
            PScore.textContent = playerscore;
            break;
        case "YOU LOSE!!!":
        resultDisplay.classList.add("redtxt");
        computerscore++;
        CScore.textContent = computerscore;

        break;
    }


}