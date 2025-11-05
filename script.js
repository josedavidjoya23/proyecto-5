const stats = {
    speed: 100,
    strength: 80,
    intelligence: 90
};

document.querySelectorAll('.increment').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const stat = e.target.dataset.stat;
        stats[stat]++;
        document.getElementById(stat).textContent = stats[stat];
    });
});

document.querySelectorAll('.decrement').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const stat = e.target.dataset.stat;
        if (stats[stat] > 0) {
            stats[stat]--;
            document.getElementById(stat).textContent = stats[stat];
        }
    });
});