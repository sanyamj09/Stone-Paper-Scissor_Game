let userScore =0;
let computerScore =0;
let container = document.querySelector('.container');
let msg = document.querySelector('.msg');
let userScoreBoard = document.querySelector('#user-score');
let computerScoreBoard = document.querySelector('#computer-score');
container.addEventListener('click', (e) => {
    if(e.target.classList.contains('choice')){
        let userChoice = e.target.classList[1];
        let computerChoice = Math.floor(Math.random()*3);
        if(computerChoice === 0){
            computerChoice = 'rock';
        } else if(computerChoice === 1){
            computerChoice = 'paper';
        }   
        else {
            computerChoice = 'scissors';
        }
        if(userChoice === computerChoice){
            msg.textContent = 'Match Draw';
        }
        else if((userChoice === 'rock' && computerChoice === 'scissors') || (userChoice === 'paper' && computerChoice === 'rock') || (userChoice === 'scissors' && computerChoice === 'paper')){
            msg.textContent = 'You win as computer chose '+computerChoice;
            userScore++;
            userScoreBoard.textContent = userScore;
            computerScoreBoard.textContent = computerScore;
        } 
        else {
            msg.textContent = 'Computer Wins as it chose '+computerChoice;
            computerScore++;
            userScoreBoard.textContent = userScore;
            computerScoreBoard.textContent = computerScore;
        }           
    }});