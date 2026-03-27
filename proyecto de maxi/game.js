const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const SCORE_EL = document.getElementById('score');
let score = 0;

const keys = {};

window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

// botones táctiles
leftBtn.ontouchstart = () => keys['ArrowLeft'] = true;
leftBtn.ontouchend = () => keys['ArrowLeft'] = false;

rightBtn.ontouchstart = () => keys['ArrowRight'] = true;
rightBtn.ontouchend = () => keys['ArrowRight'] = false;

jumpBtn.ontouchstart = () => keys[' '] = true;
jumpBtn.ontouchend = () => keys[' '] = false;

// mundo
const GRAVITY = 0.9;
const GROUND_Y = canvas.height - 40;

// jugador
const player = {
  x: 100,
  y: 100,
  w: 40,
  h: 40,
  vx: 0,
  vy: 0,
  speed: 4,
  jump: -14,
  onGround: false,
  cooldown: 0
};

const bullets = [];
const enemies = [];

function spawnEnemy(){
  enemies.push({
    x: canvas.width,
    y: GROUND_Y - 40,
    w: 30,
    h: 40,
    vx: -2,
    hp: 1
  });
}

function update(){

  // movimiento
  if(keys['ArrowLeft']) player.vx = -player.speed;
  else if(keys['ArrowRight']) player.vx = player.speed;
  else player.vx = 0;

  // salto
  if((keys[' '] || keys['ArrowUp']) && player.onGround){
    player.vy = player.jump;
    player.onGround = false;
  }

  // disparo rápido 😈
  if(keys['z']){
    if(player.cooldown <= 0){
      bullets.push({
        x: player.x + player.w,
        y: player.y + 15,
        vx: 7,
        w: 10,
        h: 5
      });
      player.cooldown = 5;
    }
  }

  if(player.cooldown > 0) player.cooldown--;

  // física
  player.vy += GRAVITY;
  player.x += player.vx;
  player.y += player.vy;

  if(player.y + player.h >= GROUND_Y){
    player.y = GROUND_Y - player.h;
    player.vy = 0;
    player.onGround = true;
  }

  // balas
  bullets.forEach(b => b.x += b.vx);

  // enemigos
  enemies.forEach(e => e.x += e.vx);

  // colisiones
  bullets.forEach((b, bi) => {
    enemies.forEach((e, ei) => {
      if(hit(b,e)){
        bullets.splice(bi,1);
        enemies.splice(ei,1);
        score += 5;
      }
    });
  });

  // limpiar fuera
  enemies.forEach((e,i)=>{
    if(e.x < -50) enemies.splice(i,1);
  });

  SCORE_EL.textContent = "Puntos: " + score;
}

// colisión
function hit(a,b){
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}

function draw(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  // suelo
  ctx.fillStyle = "#2b3b4b";
  ctx.fillRect(0,GROUND_Y,canvas.width,50);

  // jugador
  ctx.fillStyle = "yellow";
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // balas
  ctx.fillStyle = "orange";
  bullets.forEach(b=>ctx.fillRect(b.x,b.y,b.w,b.h));

  // enemigos
  ctx.fillStyle = "red";
  enemies.forEach(e=>ctx.fillRect(e.x,e.y,e.w,e.h));
}

// loop
function loop(){
  update();
  draw();

  // spawnear enemigos
  if(Math.random() < 0.02) spawnEnemy();

  requestAnimationFrame(loop);
}

loop();