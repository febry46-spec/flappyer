// ======================================
// FLAPPY BIRD - PART 3
// Setup Canvas & Gameplay Dasar
// ======================================

// ==========================
// ELEMENT
// ==========================

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const gameOver = document.getElementById("gameOver");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let musicOn = false;
musicBtn.addEventListener("click", async () => {

    try{

        if(!musicOn){

            await bgMusic.play();

            musicOn = true;

            musicBtn.innerHTML = "🔊";

            musicBtn.style.background =
            "linear-gradient(135deg,#4CAF50,#2E7D32)";

        }else{

            bgMusic.pause();

            musicOn = false;

            musicBtn.innerHTML = "🔇";

            musicBtn.style.background =
            "linear-gradient(135deg,#F44336,#B71C1C)";

        }

    }catch(err){

        console.log(err);

    }

});


const playBtn = document.getElementById("playBtn");
const exitBtn = document.getElementById("exitBtn");
const restartBtn = document.getElementById("restartBtn");
const menuBtn = document.getElementById("menuBtn");

const scoreText = document.getElementById("score");
const finalDifficulty = document.getElementById("finalDifficulty");
const bestText = document.getElementById("bestScore");


const difficulty = document.getElementById("difficulty");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// ==========================
// CANVAS
// ==========================

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

// ==========================
// GAME
// ==========================

let gameDifficulty = "Normal";
let gameRunning = false;
let score = 0;
let best = Number(localStorage.getItem("bestScore")) || 0;

bestText.innerHTML = "Best : " + best;

// ==========================
// BIRD
// ==========================

const bird = {

    x:150,

    y:250,

    width:42,

    height:32,

    velocity:0

};

let gravity = 0.45;
let jumpPower = -8;
let pipeGap = 180;
let pipeSpeed = 3;

// ==========================
// BUTTON
// ==========================

playBtn.onclick = startGame;

restartBtn.onclick = startGame;

menuBtn.onclick = () => {

    game.style.display = "none";
    gameOver.style.display = "none";
    menu.style.display = "flex";

};

exitBtn.onclick = () => {

    alert("Silakan tutup tab browser untuk keluar.");

};

// ==========================
// INPUT
// ==========================

window.addEventListener("keydown",(e)=>{

    if(e.code==="Space" && gameRunning){

        bird.velocity = jumpPower;

    }

});

canvas.addEventListener("mousedown",()=>{

    if(gameRunning){

        bird.velocity = jumpPower;

    }

});

// ==========================
// START GAME
// ==========================
function applyDifficulty(){

    switch(difficulty.value){

        case "easy":

            gameDifficulty = "Easy";

            gravity = 0.38;
            jumpPower = -8.5;
            pipeGap = 220;
            pipeSpeed = 4;
            pipeInterval = 130;

        break;

        case "normal":

            gameDifficulty = "Normal";

            gravity = 0.45;
            jumpPower = -8;
            pipeGap = 180;
            pipeSpeed = 6;
            pipeInterval = 100;

        break;

        case "hard":

            gameDifficulty = "Hard";

            gravity = 0.55;
            jumpPower = -7.5;
            pipeGap = 150;
            pipeSpeed = 12;
            pipeInterval = 75;

        break;

    }

}

function startGame(){

    menu.style.display = "none";
    gameOver.style.display = "none";
    game.style.display = "block";

    bird.y = canvas.height/2;
    bird.velocity = 0;

    score = 0;
    frame = 0;
    pipes.length = 0;

    scoreText.innerHTML = "Score : 0";

    applyDifficulty();
    gameRunning = true;

    requestAnimationFrame(gameLoop);

}

// ==========================
// DRAW SKY
// ==========================

function drawSky(){

    ctx.fillStyle = "#70C5CE";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}

// ==========================
// DRAW CLOUD
// ==========================

function drawCloud(){

    ctx.fillStyle="white";

    for(let i=0;i<5;i++){

        let x = (i*260 + Date.now()/40)% (canvas.width+300);

        ctx.beginPath();

        ctx.arc(x,80,25,0,Math.PI*2);
        ctx.arc(x+25,65,25,0,Math.PI*2);
        ctx.arc(x+50,80,25,0,Math.PI*2);

        ctx.fill();

    }

}

// ==========================
// DRAW GROUND
// ==========================

function drawGround(){

    ctx.fillStyle="#C89F65";

    ctx.fillRect(
        0,
        canvas.height-100,
        canvas.width,
        100
    );

    ctx.fillStyle="#4CAF50";

    ctx.fillRect(
        0,
        canvas.height-100,
        canvas.width,
        12
    );

}

// ==========================
// DRAW BIRD
// ==========================

function drawBird(){

    ctx.save();

    ctx.translate(
        bird.x,
        bird.y
    );

    // badan
    ctx.fillStyle="#FFD54F";

    ctx.beginPath();

    ctx.ellipse(
        0,
        0,
        20,
        15,
        0,
        0,
        Math.PI*2
    );

    ctx.fill();

    // mata
    ctx.fillStyle="white";

    ctx.beginPath();

    ctx.arc(
        8,
        -4,
        5,
        0,
        Math.PI*2
    );

    ctx.fill();

    ctx.fillStyle="black";

    ctx.beginPath();

    ctx.arc(
        10,
        -4,
        2,
        0,
        Math.PI*2
    );

    ctx.fill();

    // paruh
    ctx.fillStyle="orange";

    ctx.beginPath();

    ctx.moveTo(20,0);
    ctx.lineTo(32,-4);
    ctx.lineTo(20,6);

    ctx.fill();

    // sayap
    ctx.fillStyle="#FBC02D";

    ctx.beginPath();

    ctx.ellipse(
        -5,
        2,
        10,
        6,
        0,
        0,
        Math.PI*2
    );

    ctx.fill();

    ctx.restore();

}

// ==========================
// UPDATE BIRD
// ==========================

function updateBird(){

    bird.velocity += gravity;

    bird.y += bird.velocity;

}

// ======================================
// PART 4
// PIPE + SCORE + GAME LOOP
// ======================================

// ==========================
// PIPE
// ==========================

const pipes = [];

const pipeWidth = 70;

let frame = 0;

// ==========================
// CREATE PIPE
// ==========================

function createPipe(){

    const topHeight =
        Math.random() * 220 + 80;

    pipes.push({

        x: canvas.width,

        top: topHeight,

        bottom:
            canvas.height -
            100 -
            topHeight -
            pipeGap,

        passed:false

    });

}

// ==========================
// UPDATE PIPE
// ==========================

function updatePipes(){

    frame++;

    if(frame % 50 === 0){

        createPipe();

    }

    for(let i=0;i<pipes.length;i++){

        pipes[i].x -= pipeSpeed;

        // SCORE

        if(

            !pipes[i].passed &&

            pipes[i].x + pipeWidth < bird.x

        ){

            pipes[i].passed = true;

            score++;

            scoreText.innerHTML =
            "Score : " + score;

        }

        // REMOVE PIPE

        if(pipes[i].x < -pipeWidth){

            pipes.splice(i,1);

            i--;

        }

    }

}

// ==========================
// DRAW PIPE
// ==========================

function drawPipes(){

    ctx.fillStyle="#2E8B57";

    pipes.forEach(pipe=>{

        // atas

        ctx.fillRect(

            pipe.x,

            0,

            pipeWidth,

            pipe.top

        );

        // bawah

        ctx.fillRect(

            pipe.x,

            canvas.height-
            pipe.bottom-
            100,

            pipeWidth,

            pipe.bottom

        );

    });

}

// ==========================
// COLLISION
// ==========================

function checkCollision(){

    // tanah

    if(

        bird.y + 15 >

        canvas.height-100

    ){

        endGame();

    }

    // langit

    if(

        bird.y - 15 < 0

    ){

        bird.y = 15;

        bird.velocity = 0;

    }

    // pipa

    for(const pipe of pipes){

        const hitX =

            bird.x + 18 > pipe.x &&

            bird.x - 18 < pipe.x + pipeWidth;

        const hitY =

            bird.y - 15 < pipe.top ||

            bird.y + 15 >

            canvas.height -
            pipe.bottom -
            100;

        if(hitX && hitY){

            endGame();

        }

    }

}

// ==========================
// GAME OVER
// ==========================

function endGame(){

    finalDifficulty.textContent = gameDifficulty;

    gameRunning = false;

    if(score > best){

        best = score;

        localStorage.setItem(

            "bestScore",

            best

        );

    }

    document.getElementById("finalScore").textContent = score;

document.getElementById("recordScore").textContent = best;

finalDifficulty.textContent = gameDifficulty;

    game.style.display = "none";

    gameOver.style.display = "flex";

}

// ==========================
// GAME LOOP
// ==========================

function gameLoop(){

    if(!gameRunning) return;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawSky();

    drawCloud();

    updatePipes();

    drawPipes();

    updateBird();

    drawBird();

    drawGround();

    checkCollision();

    requestAnimationFrame(gameLoop);

}