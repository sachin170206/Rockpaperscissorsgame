let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScoreUp=document.querySelector("#user-score");
const compScoreUp=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const drawGame=()=>{
    msg.innerText="Game was Draw! Play again";
    msg.style.backgroundColor="Gray";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScoreUp.innerText=userScore;
        msg.innerText= `You Won! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="Green";
    }else{
        compScore++;
        compScoreUp.innerText=compScore;
        msg.innerText=`You Lost! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="Red";
    }
}

const playGame=(userChoice)=>{
    //computer choice
    const compChoice=genCompChoice();
    if(userChoice===compChoice){
        //Draw Game
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="rock"){
            //scissor or paper
            userWin=compChoice==="paper"?false:true;
        }else if(userChoice==="paper"){
            //rock or scissors
            userWin=compChoice==="scissors"?false:true;
        }else{
            //rock or paper
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});