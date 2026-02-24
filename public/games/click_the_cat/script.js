const cat = document.getElementById('cat');
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('start-button');
const stopButton = document.getElementById('stop-button');
const pauseButton = document.getElementById('pause-button');

let score = 0;
let isPlaying = false;
let isPaused = false;
let gameInterval;
let gameTimeout;
const gameDuration = 30000; 
let currentPowerUp = null;
let powerUpTimeout;
let remainingTime;
let startTime;
let lastPosition = { x: 0, y: 0 };

startButton.addEventListener('click', startGame);
stopButton.addEventListener('click', stopGame);
pauseButton.addEventListener('click', togglePauseGame);
cat.addEventListener('mousedown', catchCat); // Mousedown is faster than click

function startGame() {
    score = 0;
    scoreDisplay.textContent = score;
    isPlaying = true;
    isPaused = false;
    cat.style.display = 'block';
    
    startButton.disabled = true;
    stopButton.disabled = false;
    pauseButton.disabled = false;

    startTime = Date.now();
    remainingTime = gameDuration;
    
    moveCat();
    gameInterval = setInterval(moveCat, 1000);
    gameTimeout = setTimeout(endGame, remainingTime);
    spawnPowerUp();
}

function moveCat() {
    if (isPaused || !isPlaying) return;

    if (currentPowerUp === 'freeze') return;

    // Calculate bounds of the game-area only
    const maxX = gameArea.clientWidth - cat.offsetWidth;
    const maxY = gameArea.clientHeight - cat.offsetHeight;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    cat.style.left = `${x}px`;
    cat.style.top = `${y}px`;
    lastPosition = { x, y };
}

function catchCat() {
    if (isPlaying && !isPaused) {
        score += (currentPowerUp === 'doublePoints') ? 2 : 1;
        scoreDisplay.textContent = score;
        
        // Visual feedback for catch
        cat.style.transform = 'scale(1.2)';
        setTimeout(() => cat.style.transform = 'scale(1)', 100);
        
        moveCat();
    }
}

function togglePauseGame() {
    if (!isPlaying) return;

    if (isPaused) {
        isPaused = false;
        pauseButton.textContent = 'Pause';
        startTime = Date.now();
        gameTimeout = setTimeout(endGame, remainingTime);
        gameInterval = setInterval(moveCat, 1000);
    } else {
        isPaused = true;
        pauseButton.textContent = 'Resume';
        clearInterval(gameInterval);
        clearTimeout(gameTimeout);
        clearTimeout(powerUpTimeout);
        remainingTime -= Date.now() - startTime;
    }
}

function spawnPowerUp() {
    if (!isPlaying || isPaused) return;

    const powerUps = ['slowDown', 'doublePoints', 'freeze'];
    currentPowerUp = powerUps[Math.floor(Math.random() * powerUps.length)];
    
    // Apply visual CSS classes based on powerup
    if(currentPowerUp === 'doublePoints') cat.className = 'cat power-double';
    if(currentPowerUp === 'freeze') cat.className = 'cat power-freeze';

    setTimeout(() => {
        currentPowerUp = null;
        cat.className = 'cat';
    }, 4000);

    powerUpTimeout = setTimeout(spawnPowerUp, 7000);
}

function stopGame() {
    endGame();
}

function endGame() {
    isPlaying = false;
    clearInterval(gameInterval);
    clearTimeout(gameTimeout);
    clearTimeout(powerUpTimeout);
    cat.style.display = 'none';
    startButton.disabled = false;
    stopButton.disabled = true;
    pauseButton.disabled = true;
    alert(`Time's up! Score: ${score}`);
}