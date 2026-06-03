import { renderSchedule } from './schedule.js';
import { initGames } from './games.js';

const app = document.getElementById('app');

const routes = {
    home: `<h1>Добро пожаловать на Дачу</h1><p>Выбирай раздел в меню.</p>`,
    schedule: `<div id="schedule-container"></div>`,
    games: `
        <h2>Игровая зона</h2>
        <select id="game-selector">
            <option value="dino">Динозавр</option>
            <option value="snake">Змейка</option>
        </select>
        <canvas id="game-canvas" width="600" height="200"></canvas>
    `
};

function router() {
    const hash = window.location.hash.replace('#', '') || 'home';
    app.innerHTML = routes[hash] || routes['home'];
    
    if (hash === 'schedule') renderSchedule();
    if (hash === 'games') initGames();
}

window.addEventListener('hashchange', router);
router();