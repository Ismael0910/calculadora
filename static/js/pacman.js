// Configuración del canvas
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Tamaño de cada celda
const CELL_SIZE = 20;
const COLS = 28;
const ROWS = 31;

// Estados del juego
let gameRunning = false;
let gamePaused = false;
let score = 0;
let lives = 3;
let level = 1;
let dotsRemaining = 0;

// Mapa del laberinto (1 = pared, 0 = pasillo, 2 = punto, 3 = power pellet)
const originalMap = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,0,0,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

let map = [];

// Clase Pacman
class Pacman {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = CELL_SIZE - 4;
        this.speed = 2;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
        this.mouthOpen = 0;
        this.mouthSpeed = 0.15;
        this.powerMode = false;
        this.powerTimer = 0;
    }

    update() {
        // Actualizar animación de la boca
        this.mouthOpen += this.mouthSpeed;
        if (this.mouthOpen > 0.5 || this.mouthOpen < 0) {
            this.mouthSpeed *= -1;
        }

        // Intentar cambiar de dirección
        if (this.canMove(this.nextDirection.x, this.nextDirection.y)) {
            this.direction = { ...this.nextDirection };
        }

        // Mover en la dirección actual
        if (this.canMove(this.direction.x, this.direction.y)) {
            this.x += this.direction.x * this.speed;
            this.y += this.direction.y * this.speed;
        }

        // Teletransporte en los bordes
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;

        // Comer puntos
        this.eatDot();

        // Actualizar power mode
        if (this.powerMode) {
            this.powerTimer--;
            if (this.powerTimer <= 0) {
                this.powerMode = false;
            }
        }
    }

    canMove(dx, dy) {
        const nextX = this.x + dx * this.speed;
        const nextY = this.y + dy * this.speed;

        const col = Math.floor(nextX / CELL_SIZE);
        const row = Math.floor(nextY / CELL_SIZE);

        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return true;

        return map[row][col] !== 1;
    }

    eatDot() {
        const col = Math.floor(this.x / CELL_SIZE);
        const row = Math.floor(this.y / CELL_SIZE);

        if (map[row] && map[row][col] === 2) {
            map[row][col] = 0;
            score += 10;
            dotsRemaining--;
            updateScore();

            if (dotsRemaining === 0) {
                nextLevel();
            }
        } else if (map[row] && map[row][col] === 3) {
            map[row][col] = 0;
            score += 50;
            dotsRemaining--;
            this.powerMode = true;
            this.powerTimer = 300; // 5 segundos a 60fps
            updateScore();

            if (dotsRemaining === 0) {
                nextLevel();
            }
        }
    }

    draw() {
        ctx.fillStyle = '#FFFF00';
        ctx.beginPath();

        const angle = this.mouthOpen;
        let startAngle = angle;
        let endAngle = Math.PI * 2 - angle;

        // Ajustar ángulo según la dirección
        if (this.direction.x > 0) { // Derecha
            startAngle = angle;
            endAngle = Math.PI * 2 - angle;
        } else if (this.direction.x < 0) { // Izquierda
            startAngle = Math.PI + angle;
            endAngle = Math.PI - angle;
        } else if (this.direction.y > 0) { // Abajo
            startAngle = Math.PI / 2 + angle;
            endAngle = Math.PI / 2 - angle;
        } else if (this.direction.y < 0) { // Arriba
            startAngle = Math.PI * 3 / 2 + angle;
            endAngle = Math.PI * 3 / 2 - angle;
        }

        ctx.arc(this.x, this.y, this.size / 2, startAngle, endAngle);
        ctx.lineTo(this.x, this.y);
        ctx.fill();
    }

    reset() {
        this.x = 14 * CELL_SIZE;
        this.y = 23 * CELL_SIZE;
        this.direction = { x: 0, y: 0 };
        this.nextDirection = { x: 0, y: 0 };
    }
}

// Clase Ghost
class Ghost {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.startX = x;
        this.startY = y;
        this.size = CELL_SIZE - 4;
        this.speed = 1.5;
        this.direction = { x: 1, y: 0 };
        this.color = color;
        this.scared = false;
    }

    update() {
        // Cambiar dirección aleatoriamente
        if (Math.random() < 0.02) {
            const directions = [
                { x: 1, y: 0 },
                { x: -1, y: 0 },
                { x: 0, y: 1 },
                { x: 0, y: -1 }
            ];
            this.direction = directions[Math.floor(Math.random() * directions.length)];
        }

        // Mover en la dirección actual
        if (this.canMove(this.direction.x, this.direction.y)) {
            this.x += this.direction.x * this.speed;
            this.y += this.direction.y * this.speed;
        } else {
            // Cambiar dirección si hay colisión
            const directions = [
                { x: 1, y: 0 },
                { x: -1, y: 0 },
                { x: 0, y: 1 },
                { x: 0, y: -1 }
            ];
            this.direction = directions[Math.floor(Math.random() * directions.length)];
        }

        // Teletransporte en los bordes
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
    }

    canMove(dx, dy) {
        const nextX = this.x + dx * this.speed;
        const nextY = this.y + dy * this.speed;

        const col = Math.floor(nextX / CELL_SIZE);
        const row = Math.floor(nextY / CELL_SIZE);

        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return true;

        return map[row][col] !== 1;
    }

    draw() {
        if (this.scared) {
            ctx.fillStyle = '#0000FF';
        } else {
            ctx.fillStyle = this.color;
        }

        // Cuerpo del fantasma
        ctx.beginPath();
        ctx.arc(this.x, this.y - 2, this.size / 2, Math.PI, 0);
        ctx.lineTo(this.x + this.size / 2, this.y + this.size / 2);
        ctx.lineTo(this.x + this.size / 3, this.y + this.size / 3);
        ctx.lineTo(this.x + this.size / 6, this.y + this.size / 2);
        ctx.lineTo(this.x, this.y + this.size / 3);
        ctx.lineTo(this.x - this.size / 6, this.y + this.size / 2);
        ctx.lineTo(this.x - this.size / 3, this.y + this.size / 3);
        ctx.lineTo(this.x - this.size / 2, this.y + this.size / 2);
        ctx.closePath();
        ctx.fill();

        // Ojos
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(this.x - 4, this.y - 2, 3, 0, Math.PI * 2);
        ctx.arc(this.x + 4, this.y - 2, 3, 0, Math.PI * 2);
        ctx.fill();

        // Pupilas
        if (!this.scared) {
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(this.x - 3, this.y - 2, 2, 0, Math.PI * 2);
            ctx.arc(this.x + 5, this.y - 2, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    reset() {
        this.x = this.startX;
        this.y = this.startY;
        this.direction = { x: 1, y: 0 };
    }
}

// Crear instancias
let pacman = new Pacman(14 * CELL_SIZE, 23 * CELL_SIZE);
let ghosts = [
    new Ghost(13 * CELL_SIZE, 14 * CELL_SIZE, '#FF0000'),
    new Ghost(14 * CELL_SIZE, 14 * CELL_SIZE, '#FFB8FF'),
    new Ghost(15 * CELL_SIZE, 14 * CELL_SIZE, '#00FFFF'),
    new Ghost(16 * CELL_SIZE, 14 * CELL_SIZE, '#FFB852')
];

// Controles
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;

    switch(e.key) {
        case 'ArrowUp':
            pacman.nextDirection = { x: 0, y: -1 };
            e.preventDefault();
            break;
        case 'ArrowDown':
            pacman.nextDirection = { x: 0, y: 1 };
            e.preventDefault();
            break;
        case 'ArrowLeft':
            pacman.nextDirection = { x: -1, y: 0 };
            e.preventDefault();
            break;
        case 'ArrowRight':
            pacman.nextDirection = { x: 1, y: 0 };
            e.preventDefault();
            break;
    }
});

// Botones
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('pauseBtn').addEventListener('click', togglePause);
document.getElementById('restartBtn').addEventListener('click', restartGame);

function initMap() {
    map = originalMap.map(row => [...row]);
    dotsRemaining = 0;

    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if (map[row][col] === 2 || map[row][col] === 3) {
                dotsRemaining++;
            }
        }
    }
}

function drawMap() {
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            const x = col * CELL_SIZE;
            const y = row * CELL_SIZE;

            if (map[row][col] === 1) {
                // Pared
                ctx.fillStyle = '#0000FF';
                ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
                ctx.strokeStyle = '#0066FF';
                ctx.strokeRect(x, y, CELL_SIZE, CELL_SIZE);
            } else if (map[row][col] === 2) {
                // Punto
                ctx.fillStyle = '#FFB8FF';
                ctx.beginPath();
                ctx.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, 2, 0, Math.PI * 2);
                ctx.fill();
            } else if (map[row][col] === 3) {
                // Power pellet
                ctx.fillStyle = '#FFB8FF';
                ctx.beginPath();
                ctx.arc(x + CELL_SIZE / 2, y + CELL_SIZE / 2, 5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
}

function checkCollisions() {
    for (let ghost of ghosts) {
        const distance = Math.sqrt(
            Math.pow(pacman.x - ghost.x, 2) +
            Math.pow(pacman.y - ghost.y, 2)
        );

        if (distance < CELL_SIZE) {
            if (pacman.powerMode) {
                // Comer fantasma
                score += 200;
                updateScore();
                ghost.reset();
            } else {
                // Perder vida
                lives--;
                updateLives();

                if (lives <= 0) {
                    gameOver();
                } else {
                    resetPositions();
                }
            }
        }
    }

    // Actualizar estado de miedo de los fantasmas
    for (let ghost of ghosts) {
        ghost.scared = pacman.powerMode;
    }
}

function resetPositions() {
    pacman.reset();
    ghosts.forEach(ghost => ghost.reset());
}

function startGame() {
    initMap();
    resetPositions();
    gameRunning = true;
    gamePaused = false;

    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('pauseBtn').style.display = 'inline-block';

    gameLoop();
}

function togglePause() {
    gamePaused = !gamePaused;
    document.getElementById('pauseBtn').textContent = gamePaused ? 'Reanudar' : 'Pausar';

    if (!gamePaused) {
        gameLoop();
    }
}

function restartGame() {
    score = 0;
    lives = 3;
    level = 1;

    updateScore();
    updateLives();
    updateLevel();

    document.getElementById('gameOver').style.display = 'none';
    startGame();
}

function gameOver() {
    gameRunning = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').style.display = 'block';
    document.getElementById('pauseBtn').style.display = 'none';
    document.getElementById('startBtn').style.display = 'inline-block';
}

function nextLevel() {
    level++;
    updateLevel();

    // Aumentar velocidad de fantasmas
    ghosts.forEach(ghost => ghost.speed += 0.2);

    initMap();
    resetPositions();
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateLives() {
    document.getElementById('lives').textContent = lives;
}

function updateLevel() {
    document.getElementById('level').textContent = level;
}

function gameLoop() {
    if (!gameRunning || gamePaused) return;

    // Limpiar canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dibujar mapa
    drawMap();

    // Actualizar y dibujar Pacman
    pacman.update();
    pacman.draw();

    // Actualizar y dibujar fantasmas
    ghosts.forEach(ghost => {
        ghost.update();
        ghost.draw();
    });

    // Verificar colisiones
    checkCollisions();

    // Continuar el loop
    requestAnimationFrame(gameLoop);
}

// Inicializar
initMap();
drawMap();
pacman.draw();
ghosts.forEach(ghost => ghost.draw());
