const targetTitle = document.getElementById('target-title');
const daysDisplay = document.getElementById('days');
const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const statusMessage = document.getElementById('status-message');

const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;
const targetDate = new Date(`January 1, ${nextYear} 00:00:00`);

targetTitle.textContent = `COUNTDOWN TO ${nextYear}`;

function updateCountdown(){
    const now = new Date();
    const diffTime = targetDate - now;

    if (diffTime <= 0){
        daysDisplay.textContent = '00';
        hoursDisplay.textContent = '00';
        minutesDisplay.textContent = '00';
        secondsDisplay.textContent = '00';

        statusMessage.textContent = '🎉あけましておめでとう！Happy New Year ${nextYear}!🎉';
        return;
    }

    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffTime / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffTime / (1000 * 60)) % 60);
    const seconds = Math.floor((diffTime / 1000) % 60);

    daysDisplay.textContent = String(days).padStart(3, '0');
    hoursDisplay.textContent = String(hours).padStart(2, '0');
    minutesDisplay.textContent = String(minutes).padStart(2, '0');
    secondsDisplay.textContent = String(seconds).padStart(2, '0');
}

updateCountdown();

setInterval(updateCountdown, 1000);
