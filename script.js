//  GET ALL PAGES AND COMPONENT AND MAKE SURE TO DISPLAY CORRECT PAGE ON FIRST LOAD

const homePage = document.querySelector(".container");
const hurrayPage = document.querySelector(".hurray_page");
const playGround = document.querySelector(".play_ground");
const resultComponent = document.querySelector(".show_result");
const rulesBox = document.querySelector(".rules_box");
const nextButton = document.querySelector(".next_button")
const playAgainButton = document.getElementById("play_again_button");
const hurrayPagePLayAgainButton = document.getElementById("hurray_page_play_again_button");


hurrayPage.style.display = "none";
resultComponent.style.display = "none";
rulesBox.style.display = "none";
nextButton.style.display = "none";


//  SCORE BOARD ---------------------------------------

let scores = JSON.parse(localStorage.getItem("scores"));
// console.log(scores)
if (!scores) {
    scores = {
        computerScore: 0,
        userScore: 0,
    };
}
// console.log(scores.computerScore, scores.userScore)
const showComputerScore = document.getElementById("computer_score");
const showUserScore = document.getElementById("user_score");
showComputerScore.innerText = scores.computerScore;
showUserScore.innerText = scores.userScore;


//  PLAY GROUND -------------------------------------
const gestureList = ["rock","scissor","paper"];
const gestureImagePaths = {
    rock:"./assets/rock_sign.png",
    scissor:"./assets/scissor_sign.png",
    paper:"./assets/paper_sign.png"
}


const userCircle = document.querySelector(".user_circle")
const computerCircle = document.querySelector(".pc_circle")
const userCircleImage = document.getElementById("user_circle_image")
const computerCircleImage = document.getElementById("pc_circle_image")
const againstPcPara = document.querySelector(".against_pc");
const winOrLossPara = document.querySelector(".win_or_loss")



playGround.addEventListener("click", (e)=>{
    const circle = e.target.closest(".circle");
    if(!circle){
        return;
    }
    const userChoice = circle.dataset.userchose;
    const randomNumber = Math.floor(Math.random()*3);
    const computerChoice = gestureList[randomNumber];
    const result = FindMeTheWinner(userChoice,computerChoice);
    updateScore(result);
    populateImages(userChoice,computerChoice);
    if(result===0)handleTieUp();
    else if(result===1)handleUserWin();
    else handleComputerWin();
    playGround.style.display = "none";
    resultComponent.style.display = "flex"
})

// FINDS WINNER OF THE MATCH

function FindMeTheWinner(userChoice,computerChoice){
    if (userChoice === computerChoice) {
        return 0;
    }
 
    if ((userChoice === "rock" && computerChoice === "scissor")||(userChoice === "scissor" && computerChoice === "paper")||(userChoice === "paper" && computerChoice === "rock")){
        return 1;
    }

    return -1;
}

// HANDLES CORRECT CONTENT POPULATION IN CASE OF TIE

function handleTieUp(){
    winOrLossPara.innerText = "TIE UP"
    againstPcPara.style.display = "none";
    playAgainButton.innerText = "REPLAY";
    playAgainButton.style.marginTop = "53px";
    computerCircle.classList.remove("pulse_animation");
    userCircle.classList.remove("pulse_animation");
}

// HANDLES CORRECT CONTENT POPULATION IN CASE WHERE USER WINS

function handleUserWin(){
    winOrLossPara.innerText = "YOU WIN"
    againstPcPara.style.display = "block";
    playAgainButton.innerText = "PLAY AGAIN";
    userCircle.classList.add("pulse_animation");
    computerCircle.classList.remove("pulse_animation");
    nextButton.style.display = "block"
}

// HANDLES CORRECT CONTENT POPULATION IN CASE WHERE COMPUTER WINS

function handleComputerWin(){
    winOrLossPara.innerText = "YOU LOST"
    againstPcPara.style.display = "block";
    playAgainButton.innerText = "PLAY AGAIN";
    computerCircle.classList.add("pulse_animation");
    userCircle.classList.remove("pulse_animation");
} 

// POPULATES IMAGES OF THE SELECTED GESTURES BY PLAYER IN RESPECTIVE CIRCLE

function populateImages(userChoice,computerChoice){
    computerCircle.classList.remove("rock","paper","scissor");
    userCircle.classList.remove("rock","paper","scissor");
    computerCircle.classList.add(computerChoice);
    userCircle.classList.add(userChoice)
    computerCircleImage.setAttribute("src",gestureImagePaths[computerChoice]);
    computerCircleImage.setAttribute("alt",`${computerChoice} sign`);
    userCircleImage.setAttribute("src",gestureImagePaths[userChoice]);
    userCircleImage.setAttribute("alt",`${userChoice} sign`);
}

// updates SCOREBOARD 

function updateScore(result){
    if(result===0)return ;
    else if(result===1){
        scores.userScore++;
    }else{
        scores.computerScore++;
    }
    localStorage.setItem("scores",JSON.stringify(scores));
    showComputerScore.innerText = scores.computerScore;
    showUserScore.innerText = scores.userScore;
}


// HANDLES PLAY AGAIN OR REPLAY

playAgainButton.addEventListener("click",(e)=>{
    nextButton.style.display= "none";
    resultComponent.style.display="none";
    playGround.style.display = "block";
})

hurrayPagePLayAgainButton.addEventListener("click",(e)=>{
    hurrayPage.style.display = "none";
    resultComponent.style.display = "none";
    playGround.style.display = "block";
    homePage.style.display = "flex"
})

// HANDLES THE NAVIGATION TO HURRAY PAGE ON CLICK OF NEXT PAGE

nextButton.addEventListener("click",(e)=>{
    homePage.style.display = "none"
    nextButton.style.display = "none";
    hurrayPage.style.display = "flex";
})

// HANDLES RULES VIEW

const rulesButton = document.querySelector(".rules_button")
const closeButton = document.querySelector(".close_button")
rulesButton.addEventListener("click",(e)=>{
    rulesBox.style.display = "flex"
})

closeButton.addEventListener("click",(e)=>{
    rulesBox.style.display = "none";
})
