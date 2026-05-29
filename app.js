const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreDiv = document.querySelector("#user-score");
const compScoreDiv = document.querySelector("#comp-score");


let userScore = 0;
let compScore = 0;



const generateCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    //randomly generate rock, paper, or scissors

    //rondom() method only generate no. b/w 0 to 1 eq: 0.63526822, 0.76477822, 0.98776732892 etc and always in decimal

    //if we want no. in range 0-2 we multiply by 3
    //if we want no. in range 0-9 we multiply by 10

    //to remove decimal we will use floor() method of math class

    const randomIdx = Math.floor(Math.random() * 3);

    return options[randomIdx];
};


const drawGame = () => {
    // console.log("Game was draw");
    msg.innerText = "Game was a Draw. Play again.";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        // console.log("You win");
        userScore++;
        userScoreDiv.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        // console.log("You lose");
        compScore++;
        compScoreDiv.innerText = compScore;
        msg.innerText = `You lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#a72118";
    }
};

const playGame = (userChoice) => {
    // console.log("User Choice : ", userChoice);

    //Generate comp choice
    let compChoice = generateCompChoice();
    // console.log("Comp choice : ", compChoice);

    if(userChoice === compChoice){
        //draw game
        drawGame();
    }else{
        
        let userWin = true;

        if(userChoice === "rock") {
            //compchoice = paper or scissors
            userWin = (compChoice === "paper") ? false : true;
        }else if(userChoice === "paper"){
            //compChoice = rock, scissors
            userWin = (compChoice === "scissors") ? false : true;
        }else{
            //compChoice = rock, paper
            userWin = (compChoice === "rock") ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);

    }

};




choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        // console.log("Choice was clicked", userChoice);
        playGame(userChoice);
    });
});