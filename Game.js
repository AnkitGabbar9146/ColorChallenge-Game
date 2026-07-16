let colors = [
    "red", "orange", "blue", "green",
    "black", "grey", "hotpink", "purple",
    "white", "yellow", "lightgreen", "maroon",
    "khaki", "brown", "navy", "indigo"
];

let targetColor = "";
let score = 0;
let time = 30;
let timer = null;
let isPaused = false;
let gameRunning = false;

const grid = document.getElementById("grid");
const targetColorDisplay = document.getElementById("target-color");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const gameOverSound = document.getElementById("gameOverSound");

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function createGrid() {

    grid.innerHTML = "";

    shuffleArray(colors);

    targetColor = colors[Math.floor(Math.random() * colors.length)];

    targetColorDisplay.textContent = targetColor;

    colors.forEach(color => {

        const box = document.createElement("div");

        box.className = "color-box";

        box.style.backgroundColor = color;

        box.onclick = () => handleClick(color);

        grid.appendChild(box);

    });

}

function handleClick(color) {

    if (!gameRunning || isPaused || time <= 0)
        return;

    if (color === targetColor) {

        score++;

        scoreDisplay.textContent = score;

        correctSound.currentTime = 0;
        correctSound.play();

        createGrid();

    }

    else {

        if (score > 0)
            score--;

        scoreDisplay.textContent = score;

        wrongSound.currentTime = 0;
        wrongSound.play();

    }

}

function startGame() {

    score = 0;

    time = 30;

    isPaused = false;

    gameRunning = true;

    scoreDisplay.textContent = score;

    timeDisplay.textContent = time;

    playAgainBtn.style.display = "none";

    pauseBtn.innerHTML = "⏸ Pause";

    createGrid();

    clearInterval(timer);

    timer = setInterval(updateTimer, 1000);

}

function updateTimer() {

    if (isPaused)
        return;

    time--;

    timeDisplay.textContent = time;

    if (time <= 0) {

        clearInterval(timer);

        gameRunning = false;

        gameOverSound.play();

        playAgainBtn.style.display = "inline-block";

        setTimeout(() => {

            alert("🎉 Game Over!\n\n🏆 Final Score : " + score);

        }, 200);

    }

}

pauseBtn.addEventListener("click", () => {

    if (!gameRunning)
        return;

    isPaused = !isPaused;

    if (isPaused)
        pauseBtn.innerHTML = "▶ Resume";

    else
        pauseBtn.innerHTML = "⏸ Pause";

});

playAgainBtn.addEventListener("click", startGame);
startBtn.addEventListener("click", startGame);
document.getElementById("dark").addEventListener("click", () => {

    document.body.classList.add("dark-mode");

});

document.getElementById("light").addEventListener("click", () => {

    document.body.classList.remove("dark-mode");

});