const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let birdY = 200;
let birdVelocity = 0;
const gravity = 0.5;
const jump = -8;

let pipes = [];
const pipeWidth = 60;
const pipeGap = 150;
let frame = 0;
let score = 0;

document.addEventListener("keydown", e => {
  if (e.code === "Space") birdVelocity = jump;
});

function createPipe() {
  const topHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;
  pipes.push({ x: canvas.width, top: topHeight });
}

function update() {
  frame++;
  birdVelocity += gravity;
  birdY += birdVelocity;

  if (frame % 100 === 0) createPipe();

  pipes.forEach(pipe => pipe.x -= 2);

  // Collision detection
  for (let pipe of pipes) {
    if (
      birdY < pipe.top ||
      birdY > pipe.top + pipeGap
    ) {
      if (pipe.x < 50 && pipe.x + pipeWidth > 20) {
        alert("Game Over! Score: " + score);
        document.location.reload();
      }
    }
    if (pipe.x + pipeWidth === 20) score++;
  }

  if (birdY > canvas.height || birdY < 0) {
    alert("Game Over! Score: " + score);
    document.location.reload();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bird
  ctx.fillStyle = "yellow";
  ctx.fillRect(20, birdY, 30, 30);

  // Pipes
  ctx.fillStyle = "green";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, pipe.top + pipeGap, pipeWidth, canvas.height);
  });

  // Score
  ctx.fillStyle = "white";
  ctx.font = "24px Arial";
  ctx.fillText("Score: " + score, 10, 30);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
