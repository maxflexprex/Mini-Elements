const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  score: document.getElementById("score"),
  health: document.getElementById("health"),
  streak: document.getElementById("streak"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayText: document.getElementById("overlayText"),
  restartBtn: document.getElementById("restartBtn"),
  pauseBtn: document.getElementById("pauseBtn"),
};

const controls = {
  leftBtn: document.getElementById("leftBtn"),
  rightBtn: document.getElementById("rightBtn"),
  jumpBtn: document.getElementById("jumpBtn"),
  shootBtn: document.getElementById("shootBtn"),
};

const KEYS = {
  left: ["ArrowLeft", "a", "A"],
  right: ["ArrowRight", "d", "D"],
  jump: ["ArrowUp", "w", "W", " "],
  shoot: ["j", "J"],
  pause: ["p", "P"],
};

const state = {
  keys: {},
  bullets: [],
  enemies: [],
  particles: [],
  score: 0,
  health: 3,
  streak: 1,
  bestScore: Number(localStorage.getItem("miniElementsBest") || 0),
  gameOver: false,
  paused: true,
  spawnTimer: 0,
  time: 0,
};

const world = {
  gravity: 1700,
  floorHeight: 72,
  floorY: canvas.height - 72,
};

const player = {
  x: 80,
  y: world.floorY - 68,
  w: 48,
  h: 68,
  vx: 0,
  vy: 0,
  speed: 350,
  jumpForce: -730,
  canJump: false,
  fireCooldown: 0,
  iFrames: 0,
};

function resetGame() {
  state.bullets.length = 0;
  state.enemies.length = 0;
  state.particles.length = 0;
  state.score = 0;
  state.health = 3;
  state.streak = 1;
  state.gameOver = false;
  state.paused = false;
  state.spawnTimer = 0.7;
  state.time = 0;

  Object.assign(player, {
    x: 80,
    y: world.floorY - 68,
    vx: 0,
    vy: 0,
    canJump: false,
    fireCooldown: 0,
    iFrames: 0,
  });

  hideOverlay();
  updateUI();
}

function showOverlay(title, text, showRestart = true) {
  ui.overlayTitle.textContent = title;
  ui.overlayText.textContent = text;
  ui.restartBtn.style.display = showRestart ? "inline-block" : "none";
  ui.overlay.classList.remove("hidden");
}

function hideOverlay() {
  ui.overlay.classList.add("hidden");
}

function isPressed(action) {
  return KEYS[action].some((key) => state.keys[key]);
}

function spawnEnemy() {
  const speed = 120 + Math.min(state.time * 8, 180);
  const hp = state.time > 30 && Math.random() > 0.65 ? 2 : 1;
  const h = 46 + Math.random() * 20;

  state.enemies.push({
    x: canvas.width + 30,
    y: world.floorY - h,
    w: 38,
    h,
    vx: -speed,
    hp,
    damage: 1,
  });
}

function shoot() {
  if (player.fireCooldown > 0) return;

  state.bullets.push({
    x: player.x + player.w - 4,
    y: player.y + player.h * 0.45,
    w: 14,
    h: 6,
    vx: 620,
    damage: 1,
  });

  player.fireCooldown = 0.18;
}

function damagePlayer(amount) {
  if (player.iFrames > 0) return;

  state.health -= amount;
  state.streak = 1;
  player.iFrames = 1;

  if (state.health <= 0) {
    state.health = 0;
    state.gameOver = true;
    state.paused = true;

    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      localStorage.setItem("miniElementsBest", String(state.bestScore));
    }

    showOverlay(
      "Fin de la partida",
      `Puntaje: ${state.score} · Mejor: ${state.bestScore}`,
      true,
    );
  }

  updateUI();
}

function gainScore(amount) {
  state.score += Math.round(amount * state.streak);
  state.streak = Math.min(state.streak + 0.1, 4);
  updateUI();
}

function updateUI() {
  ui.score.textContent = String(state.score);
  ui.health.textContent = String(state.health);
  ui.streak.textContent = `x${state.streak.toFixed(1)}`;
  ui.pauseBtn.textContent = state.paused && !state.gameOver ? "Continuar" : "Pausar";
}

function hit(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function createExplosion(x, y, color) {
  for (let i = 0; i < 8; i += 1) {
    state.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 280,
      vy: -Math.random() * 260,
      life: 0.4 + Math.random() * 0.5,
      color,
    });
  }
}

function update(dt) {
  if (state.paused) return;

  state.time += dt;
  state.spawnTimer -= dt;

  if (state.spawnTimer <= 0) {
    spawnEnemy();
    const spawnRate = Math.max(0.38, 1 - state.time * 0.02);
    state.spawnTimer = spawnRate + Math.random() * 0.4;
  }

  if (isPressed("left")) {
    player.vx = -player.speed;
  } else if (isPressed("right")) {
    player.vx = player.speed;
  } else {
    player.vx = 0;
  }

  if (isPressed("jump") && player.canJump) {
    player.vy = player.jumpForce;
    player.canJump = false;
  }

  if (isPressed("shoot")) {
    shoot();
  }

  player.fireCooldown = Math.max(0, player.fireCooldown - dt);
  player.iFrames = Math.max(0, player.iFrames - dt);

  player.vy += world.gravity * dt;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x + player.vx * dt));
  player.y += player.vy * dt;

  if (player.y + player.h >= world.floorY) {
    player.y = world.floorY - player.h;
    player.vy = 0;
    player.canJump = true;
  }

  state.bullets.forEach((bullet) => {
    bullet.x += bullet.vx * dt;
  });

  state.enemies.forEach((enemy) => {
    enemy.x += enemy.vx * dt;
  });

  state.particles.forEach((particle) => {
    particle.life -= dt;
    particle.vy += world.gravity * 0.7 * dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
  });

  state.bullets = state.bullets.filter((bullet) => bullet.x < canvas.width + 20);
  state.enemies = state.enemies.filter((enemy) => enemy.x + enemy.w > -20);
  state.particles = state.particles.filter((particle) => particle.life > 0);

  state.bullets.forEach((bullet) => {
    state.enemies.forEach((enemy) => {
      if (!hit(bullet, enemy)) return;

      bullet.hit = true;
      enemy.hp -= bullet.damage;

      createExplosion(bullet.x, bullet.y, "#ffd166");

      if (enemy.hp <= 0) {
        enemy.dead = true;
        gainScore(10);
        createExplosion(enemy.x + enemy.w * 0.5, enemy.y + enemy.h * 0.4, "#ff5f74");
      }
    });
  });

  state.bullets = state.bullets.filter((bullet) => !bullet.hit);
  state.enemies = state.enemies.filter((enemy) => !enemy.dead);

  state.enemies.forEach((enemy) => {
    if (hit(player, enemy)) {
      enemy.dead = true;
      createExplosion(enemy.x, enemy.y, "#ffffff");
      damagePlayer(enemy.damage);
    }

    if (enemy.x + enemy.w < 0) {
      enemy.dead = true;
      damagePlayer(1);
    }
  });

  state.enemies = state.enemies.filter((enemy) => !enemy.dead);
}

function drawBackground() {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#29488d");
  gradient.addColorStop(0.6, "#1d274f");
  gradient.addColorStop(1, "#0a0a10");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffffff10";
  for (let i = 0; i < 20; i += 1) {
    const x = (i * 97 + state.time * 20) % (canvas.width + 200) - 100;
    const y = 40 + (i % 7) * 35;
    ctx.fillRect(x, y, 60, 3);
  }

  ctx.fillStyle = "#16171f";
  ctx.fillRect(0, world.floorY, canvas.width, world.floorHeight);
}

function drawPlayer() {
  const blink = player.iFrames > 0 && Math.floor(player.iFrames * 15) % 2 === 0;
  if (blink) return;

  ctx.fillStyle = "#f9f871";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.fillStyle = "#14213d";
  ctx.fillRect(player.x + 10, player.y + 12, 8, 8);
}

function draw() {
  drawBackground();
  drawPlayer();

  ctx.fillStyle = "#ffa62b";
  state.bullets.forEach((bullet) => {
    ctx.fillRect(bullet.x, bullet.y, bullet.w, bullet.h);
  });

  state.enemies.forEach((enemy) => {
    ctx.fillStyle = enemy.hp > 1 ? "#ef476f" : "#ff7b54";
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);

    if (enemy.hp > 1) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(enemy.x, enemy.y - 8, enemy.w * (enemy.hp / 2), 4);
    }
  });

  state.particles.forEach((particle) => {
    ctx.globalAlpha = Math.max(0, particle.life);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x, particle.y, 4, 4);
  });
  ctx.globalAlpha = 1;
}

let lastTime = performance.now();

function frame(now) {
  const dt = Math.min(0.032, (now - lastTime) / 1000);
  lastTime = now;

  update(dt);
  draw();

  requestAnimationFrame(frame);
}

window.addEventListener("keydown", (event) => {
  state.keys[event.key] = true;

  if (KEYS.pause.includes(event.key) && !state.gameOver) {
    state.paused = !state.paused;
    if (!state.paused) {
      hideOverlay();
    } else {
      showOverlay("Pausa", "Presiona P o el botón para continuar.", false);
    }
    updateUI();
  }

  if (event.key === "Enter" && state.paused && !state.gameOver) {
    state.paused = false;
    hideOverlay();
    updateUI();
  }
});

window.addEventListener("keyup", (event) => {
  state.keys[event.key] = false;
});

function setTouchControl(button, keyName) {
  const onStart = () => {
    state.keys[keyName] = true;
  };

  const onEnd = () => {
    state.keys[keyName] = false;
  };

  button.addEventListener("touchstart", onStart, { passive: true });
  button.addEventListener("touchend", onEnd, { passive: true });
  button.addEventListener("mousedown", onStart);
  button.addEventListener("mouseup", onEnd);
  button.addEventListener("mouseleave", onEnd);
}

setTouchControl(controls.leftBtn, "ArrowLeft");
setTouchControl(controls.rightBtn, "ArrowRight");
setTouchControl(controls.jumpBtn, "ArrowUp");
setTouchControl(controls.shootBtn, "j");

ui.restartBtn.addEventListener("click", resetGame);
ui.pauseBtn.addEventListener("click", () => {
  if (state.gameOver) return;
  state.paused = !state.paused;
  if (state.paused) {
    showOverlay("Pausa", "Presiona P o el botón para continuar.", false);
  } else {
    hideOverlay();
  }
  updateUI();
});

showOverlay(
  "Mini Elements",
  `Sobrevive y suma puntos. Mejor puntaje guardado: ${state.bestScore}`,
  true,
);
updateUI();
requestAnimationFrame(frame);
