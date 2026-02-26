let playerScore=0;
let computerScore=0;
let computerChoice;
function rock(){
    let computerNum=Math.random();
    if(computerNum<=0.33){
        computerChoice="rock";
    }
    else if(computerNum<=0.67){
        computerChoice="paper";
    }
    else{
        computerChoice="scissors";
    }
    if(computerChoice==="paper"){
        computerScore++;
        document.getElementById("result").innerHTML="Computer Wins! paper beat rock!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else if (computerChoice==="scissors"){
        playerScore++;
        document.getElementById("result").innerHTML="Player Wins! rock beat scissors!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else{
        document.getElementById("result").innerHTML="It's a tie!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }


}

function paper(){
    
    let computerNum=Math.random();
    if(computerNum<=0.33){
        computerChoice="rock";
    }
    else if(computerNum<=0.67){
        computerChoice="paper";
    }
    else{
        computerChoice="scissors";
    }
    if(computerChoice==="paper"){
        
        document.getElementById("result").innerHTML="It's a tie!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else if (computerChoice==="scissors"){
        computerScore++;
        document.getElementById("result").innerHTML="Computer Wins! scissors beat paper!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else{
        playerScore++;
        document.getElementById("result").innerHTML="player Wins! paper beat rock";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
}

function scissors(){
    
    let computerNum=Math.random();
    if(computerNum<=0.33){
        computerChoice="rock";
    }
    else if(computerNum<=0.67){
        computerChoice="paper";
    }
    else{
        computerChoice="scissors";
    }
    if(computerChoice==="paper"){
        playerScore++;
        document.getElementById("result").innerHTML="Player Wins! scissors beat paper!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else if (computerChoice==="scissors"){
        
        document.getElementById("result").innerHTML="It's a tie!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
    else{
        computerScore++;
        document.getElementById("result").innerHTML="Computer Wins! rock beat scissors!";
        document.getElementById("computer-score").innerHTML=computerScore;
        document.getElementById("user-score").innerHTML=playerScore;
    }
}