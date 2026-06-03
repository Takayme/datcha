const events = [
    { day: 'Пн-Вс', event: 'Minecraft', time: '24/7' },
    { day: 'Сб', event: 'DnD', time: '12:00' }
];

export function renderSchedule() {
    const container = document.getElementById('schedule-container');
    container.innerHTML = `<table>${events.map(e => `
        <tr><td>${e.day}</td><td>${e.event}</td><td>${e.time}</td></tr>
    `).join('')}</table>`;
}