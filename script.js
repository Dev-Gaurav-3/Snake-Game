const board = document.querySelector('.board');
const blockHeight = 30;
const blockWidth = 30;
const startBtn = document.querySelector('.btn-start');
const restartBtn = document.querySelector('.btn-restart');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector(".start");
const overGameModal = document.querySelector(".restart");
const highScore = document.querySelector("#high-score");
const Score = document.querySelector("#score");
const scoreOnRestart = document.querySelector(".scoreOnRestart");
const timer = document.querySelector("#timer");


const Cols = Math.floor(board.clientWidth/blockWidth);
const Rows = Math.floor(board.clientHeight/blockHeight);
let IntervaId = null;
let food = {x:Math.floor(Math.random()*Rows),y:Math.floor(Math.random()*Cols)};

const blocks = [];
let snake = [{
    x:1,y:3,
}];

for (let row = 0; row < Rows; row++) {
    for (let col = 0; col < Cols; col++) {
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block); 
        blocks[`${row} - ${col}`] = block;
    }
}

let score = 0;
let highestScore = Number(localStorage.getItem("highestScore")) || 0; 
highScore.textContent = localStorage.getItem("highestScore") || 0;
let timerInterval = null;
let time = `00-00`;

function render(){

    let head = null;

    blocks[`${food.x} - ${food.y}`].classList.add("food");

    if(direction == 'left'){
        head = {x:snake[0].x , y: snake[0].y-1};
    }
    else if(direction == 'right'){
        head = {x:snake[0].x , y:snake[0].y+1};
    }
    else if(direction == 'up'){
        head = {x:snake[0].x-1 , y:snake[0].y};
    }
    else if(direction == 'down'){
        head = {x:snake[0].x+1 , y:snake[0].y};
    }
    if (head.x < 0 || head.x >= Rows || head.y < 0 || head.y >= Cols) {
        clearInterval(IntervaId);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        overGameModal.style.display = "flex";
        scoreOnRestart.textContent = `You Scored: ${score}`;
        return ;
    }

    if(head.x == food.x && head.y == food.y){
        Score.textContent = ++score;
        if(score>highestScore){
            highestScore = score;
            highScore.textContent = score;
            localStorage.setItem("highestScore",highestScore.toString());
        }
        blocks[`${food.x} - ${food.y}`].classList.remove("food");
        food = {x:Math.floor(Math.random()*Rows),y:Math.floor(Math.random()*Cols)}; 
        blocks[`${food.x} - ${food.y}`].classList.add("food");
        snake.push(head);
    }


    snake.forEach(segment =>{
        blocks[`${segment.x} - ${segment.y}`].classList.remove("fill");
    })

    snake.unshift(head);
    snake.pop();
    snake.forEach(segment =>{
        blocks[`${segment.x} - ${segment.y}`].classList.add("fill");
    });
};

let direction = "down";

// Start Button //

startBtn.addEventListener("click",()=>{
    modal.style.display = 'none';
    IntervaId = setInterval(() => {render()},100);
    timerInterval = setInterval(() =>{
        let [m,s] = time.split("-").map(Number);

        if(s == 59){
            m += 1;
            s = 0;
        }
        else{
            s += 1;
        }
        time = `${m}-${s}`;
        timer.textContent = `Timer: ${time}`;
    },1000);
});

// Restart Button //

restartBtn.addEventListener("click",restartGame);

function restartGame() {

    // remove food and snake
    blocks[`${food.x} - ${food.y}`].classList.remove("food");
    snake.forEach(segment =>{
        blocks[`${segment.x} - ${segment.y}`].classList.remove("fill");
    });

    // reset score
    Score.textContent = 0;
    score = 0;

    // reset timer
    clearInterval(timerInterval);
    time = "00-00";
    timer.textContent = "Timer: 00-00";

    timerInterval = setInterval(() =>{
        let [m,s] = time.split("-").map(Number);

        if(s == 59){
            m += 1;
            s = 0;
        } else {
            s += 1;
        }

        time = `${m}-${s}`;
        timer.textContent = `Timer: ${time}`;

    },1000);

    modal.style.display = "none";
    direction = "down";
    snake = [{x:1,y:3}];
    food = {x:Math.floor(Math.random()*Rows),y:Math.floor(Math.random()*Cols)};

    clearInterval(IntervaId);
    IntervaId = setInterval(() => {render()},100);
}

// Right Left Up Down //

addEventListener("keydown",(e)=>{
    if(e.key == "ArrowUp") direction = "up";
    else if(e.key == "ArrowDown") direction = "down";
    else if(e.key == "ArrowRight") direction = "right";
    else if(e.key == "ArrowLeft") direction = "left";
})