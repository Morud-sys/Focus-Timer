let timerInterval;
let totalSeconds;
let paused = false;

const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById('pauseButton');
const restartButton = document.getElementById('restartButton');

startButton.addEventListener('click', () => {
    const name = document.getElementById('username').value.trim();
    const focusMinutes = parseInt(document.getElementById('focusTime').value);

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    const breakTimes = { 20: 5, 30: 7, 40: 10, 60: 15 };
    const breakMinutes = breakTimes[focusMinutes];

    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('timerScreen').style.display = 'block';
    document.getElementById('greeting').innerText = `Stay focused, ${name}!`;
    document.getElementById('timerMessage').innerText = "";

    totalSeconds = focusMinutes * 60;
    paused = false;
    pauseButton.innerText = "Pause";
    updateCountdown(totalSeconds);

    clearInterval(timerInterval);
    timerInterval = setInterval(() => countdown(breakMinutes), 1000);
});

pauseButton.addEventListener('click', () => {
    paused = !paused;
    pauseButton.innerText = paused ? "Resume" : "Pause";
});

restartButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    document.getElementById('timerScreen').style.display = 'none';
    document.getElementById('startScreen').style.display = 'block';
    document.getElementById('username').value = "";
});

function countdown(breakMinutes) {
    if (!paused) {
        totalSeconds--;
        updateCountdown(totalSeconds);
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            document.getElementById('timerMessage').innerText = `Time's up! Take a ${breakMinutes}-minute break. 🌸`;
        }
    }
}

function updateCountdown(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById('countdown').innerText = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}