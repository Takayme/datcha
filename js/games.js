export function initGames() {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const selector = document.getElementById('game-selector');

    selector.addEventListener('change', (e) => {
        if(e.target.value === 'dino') startDino(ctx);
        if(e.target.value === 'snake') startSnake(ctx);
    });
}

// Пример логики Динозавра
function startDino(ctx) {
    let y = 150;
    let dy = 0;
    
    function draw() {
        ctx.clearRect(0, 0, 600, 200);
        ctx.fillStyle = '#fff';
        ctx.fillRect(50, y, 40, 40); // "Моделька" динозавра
        
        dy += 0.5; // Гравитация
        y += dy;
        if (y > 150) { y = 150; dy = 0; }
        
        requestAnimationFrame(draw);
    }
    
    window.addEventListener('keydown', (e) => {
        if(e.code === 'Space') dy = -10; // Прыжок
    });
    
    draw();
}

// Пример логики Змейки
function startSnake(ctx) {
    // Тут реализация сетки и массива snakeBody[]
    console.log("Snake started");
}