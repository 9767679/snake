const BOARD_SIZE = 30;
const INITIAL_SPEED = 200;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 10;

let snake = [];
let direction = { x: 1, y: 0 };
let food = {};
let score = 0;
let speed = INITIAL_SPEED;
let isRunning = false;
let isPaused = false;
let gameInterval;

const gameBoard = document.getElementById('game-board');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const scoreDisplay = document.getElementById('score');

let cells = [];

function initBoard() {
    gameBoard.innerHTML = '';
    cells = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        cells[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.style.left = `${j * 20}px`;
            cell.style.top = `${i * 20}px`;
            gameBoard.appendChild(cell);
            cells[i][j] = cell;
        }
    }
}

function randomFood() {
    let newFood;
    do {
        newFood = {
            x: Math.floor(Math.random() * BOARD_SIZE),
            y: Math.floor(Math.random() * BOARD_SIZE)
        };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
}

function wrapPosition(pos) {
    return (pos + BOARD_SIZE) % BOARD_SIZE;
}

function isCollision(head) {
    return snake.some(segment => segment.x === head.x && segment.y === head.y);
}

function moveSnake() {
    const head = { ...snake[0] };
    head.x = wrapPosition(head.x + direction.x);
    head.y = wrapPosition(head.y + direction.y);
    return head;
}

function update() {
    const newHead = moveSnake();
    if (isCollision(newHead)) {
        gameOver();
        return;
    }
    snake.unshift(newHead);
    if (newHead.x === food.x && newHead.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        food = randomFood();
        speed = Math.max(MIN_SPEED, speed - SPEED_INCREMENT);
        clearInterval(gameInterval);
        gameInterval = setInterval(gameLoop, speed);
    } else {
        snake.pop();
    }
}

function draw() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            cells[i][j].classList.remove('snake', 'food');
        }
    }
    snake.forEach(segment => {
        cells[segment.y][segment.x].classList.add('snake');
    });
    cells[food.y][food.x].classList.add('food');
}

function gameLoop() {
    if (!isRunning || isPaused) return;
    update();
    draw();
}

function startGame() {
    snake = [
        { x: 10, y: 15 },
        { x: 9, y: 15 },
        { x: 8, y: 15 }
    ];
    direction = { x: 1, y: 0 };
    food = randomFood();
    score = 0;
    scoreDisplay.textContent = score;
    speed = INITIAL_SPEED;
    isRunning = true;
    isPaused = false;
    pauseBtn.textContent = 'Pause';
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, speed);
    draw();
}

function togglePause() {
    if (!isRunning) return;
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
}

function gameOver() {
    isRunning = false;
    clearInterval(gameInterval);
    alert('Game Over! Score: ' + score);
}

function handleKey(event) {
    if (!isRunning || isPaused) return;
    const key = event.key;
    if (key === 'ArrowUp' && direction.y === 0) {
        direction = { x: 0, y: -1 };
    } else if (key === 'ArrowDown' && direction.y === 0) {
        direction = { x: 0, y: 1 };
    } else if (key === 'ArrowLeft' && direction.x === 0) {
        direction = { x: -1, y: 0 };
    } else if (key === 'ArrowRight' && direction.x === 0) {
        direction = { x: 1, y: 0 };
    }
}

document.addEventListener('keydown', handleKey);
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);

initBoard();