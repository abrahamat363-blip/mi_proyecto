const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const popSound = document.getElementById('pop-sound');
const bgMusic = document.getElementById('bg-music');

let score = 0;
let playing = false;
let paused = false;
let gameInterval;
let remainingTime = 30000;
let startTime;

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);

function startGame() {
  if (playing) return;
  playing = true;
  paused = false;
  score = 0;
  scoreDisplay.textContent = score;
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  bgMusic.volume = 0.4;
  bgMusic.play();
  gameArea.innerHTML = "";
  startTime = Date.now();

  gameInterval = setInterval(spawnPumpkin, 900);
  requestAnimationFrame(checkTime);
}

function spawnPumpkin() {
  if (paused) return;
  const pumpkin = document.createElement('img');
  pumpkin.src = 'https://cdn-icons-png.flaticon.com/512/5769/5769603.png'; // 🎃 calabaza real
  pumpkin.classList.add('pumpkin');
  pumpkin.style.left = Math.random() * (gameArea.clientWidth - 70) + 'px';
  pumpkin.style.top = Math.random() * (gameArea.clientHeight - 70) + 'px';

  pumpkin.addEventListener('click', () => {
    if (!playing || paused) return;
    score++;
    scoreDisplay.textContent = score;
    popSound.currentTime = 0;
    popSound.play();

    const popup = document.createElement('div');
    popup.classList.add('popup');
    popup.textContent = '+1 🎃';
    popup.style.position = 'absolute';
    popup.style.left = pumpkin.style.left;
    popup.style.top = pumpkin.style.top;
    gameArea.appendChild(popup);

    setTimeout(() => popup.remove(), 800);
    pumpkin.remove();
  });

  gameArea.appendChild(pumpkin);
  setTimeout(() => {
    if (gameArea.contains(pumpkin)) pumpkin.remove();
  }, 1500);
}

function checkTime() {
  if (!playing || paused) return;
  const elapsed = Date.now() - startTime;
  const remaining = remainingTime - elapsed;
  if (remaining <= 0) {
    stopGame();
  } else {
    requestAnimationFrame(checkTime);
  }
}

function togglePause() {
  if (!playing) return;

  paused = !paused;
  if (paused) {
    clearInterval(gameInterval);
    remainingTime -= Date.now() - startTime;
    bgMusic.pause();
    pauseBtn.textContent = 'Reanudar';
  } else {
    startTime = Date.now();
    gameInterval = setInterval(spawnPumpkin, 900);
    bgMusic.play();
    pauseBtn.textContent = 'Pausar';
    requestAnimationFrame(checkTime);
  }
}

function stopGame() {
  clearInterval(gameInterval);
  playing = false;
  paused = false;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  pauseBtn.textContent = 'Pausar';
  bgMusic.pause();
  bgMusic.currentTime = 0;
  alert(`🎃 ¡Fin del juego! Puntuación final: ${score}`);
}
