const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let player = {
    x: 50,
    y: 200,
    width: 40,
    height: 40,
    speed: 5,
    velocityY: 0,
    jumping: false
};

let gravity = 0.8;
let keys = {};

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1a0033';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff9d';
    ctx.fillRect(0, 260, canvas.width, 40);

    ctx.fillStyle = '#ff00aa';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    ctx.fillStyle = 'white';
    ctx.fillRect(player.x + 10, player.y + 10, 8, 8);
    ctx.fillRect(player.x + 25, player.y + 10, 8, 8);
}

function update() {
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) player.x -= player.speed;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) player.x += player.speed;

    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y >= 220) {
        player.y = 220;
        player.velocityY = 0;
        player.jumping = false;
    }

    if (player.x < 0) player.x = 0;
    if (player.x > canvas.width - player.width) player.x = canvas.width - player.width;
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

window.addEventListener('keydown', e => {
    keys[e.key] = true;
    if ((e.key === ' ' || e.key === 'Spacebar') && !player.jumping) {
        player.velocityY = -18;
        player.jumping = true;
    }
});

window.addEventListener('keyup', e => {
    keys[e.key] = false;
});

gameLoop();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
