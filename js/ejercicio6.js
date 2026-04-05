let countdown;
let secondsLeft;
const timerDisplay = document.getElementById('countdown');
const minutesInput = document.getElementById('minutes');

function timer(seconds) {// paso parametro de segundos ingresados
    clearInterval(countdown);
    const now = Date.now();
    const then = now + seconds * 1000;
    displayTimeLeft(seconds);

    countdown = setInterval(() => {
        secondsLeft = Math.round((then - Date.now()) / 1000);
        if (secondsLeft < 0) {
            clearInterval(countdown);
            return;
        }
        displayTimeLeft(secondsLeft);
    }, 1000);
}

function displayTimeLeft(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainderSeconds = seconds % 60;
    const display = `${minutes < 10 ? '0' : ''}${minutes}:${remainderSeconds < 10 ? '0' : ''}${remainderSeconds}`;
    timerDisplay.textContent = display; //muestro el countdonwn
}

document.getElementById('start').addEventListener('click', () => {
    if (secondsLeft > 0) { // Reanudar
        timer(secondsLeft);
    } else { // Iniciar nuevo
        const mins = minutesInput.value;
        timer(mins * 60); // tiempo ingresado * 60 para saber los segundos 
    }
});

document.getElementById('pause').addEventListener('click', () => clearInterval(countdown));
document.getElementById('reset').addEventListener('click', () => {
    clearInterval(countdown);
    timerDisplay.textContent = "00:00";
    secondsLeft = 0;
    minutesInput.value = "";
});