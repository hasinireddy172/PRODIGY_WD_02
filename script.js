let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

const minDisplay = document.getElementById("minutes");
const secDisplay = document.getElementById("seconds");
const milliDisplay = document.getElementById("milliseconds");
const laps = document.getElementById("laps");

function updateDisplay() {
    minDisplay.textContent =
        minutes < 10 ? "0" + minutes : minutes;

    secDisplay.textContent =
        seconds < 10 ? "0" + seconds : seconds;

    milliDisplay.textContent =
        milliseconds < 10 ? "0" + milliseconds : milliseconds;
}

function startTimer() {

    if (timer !== null) return;

    timer = setInterval(() => {

        milliseconds++;

        if (milliseconds === 100) {
            milliseconds = 0;
            seconds++;
        }

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        updateDisplay();

    }, 10);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {

    clearInterval(timer);
    timer = null;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    updateDisplay();

    laps.innerHTML = "";
}

function addLap() {

    if (
        minutes === 0 &&
        seconds === 0 &&
        milliseconds === 0
    ) {
        return;
    }

    const li = document.createElement("li");

    li.textContent =
        `Lap ${laps.children.length + 1} : ` +
        `${String(minutes).padStart(2,"0")}:` +
        `${String(seconds).padStart(2,"0")}:` +
        `${String(milliseconds).padStart(2,"0")}`;

    laps.prepend(li);
}

document
.getElementById("start")
.addEventListener("click", startTimer);

document
.getElementById("pause")
.addEventListener("click", pauseTimer);

document
.getElementById("reset")
.addEventListener("click", resetTimer);

document
.getElementById("lap")
.addEventListener("click", addLap);

updateDisplay();