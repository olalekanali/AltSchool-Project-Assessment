const startStopBtn = document.querySelector(".start-stop-btn");
const resetBtn = document.querySelector(".reset-btn");
const lapBtn = document.querySelector(".lap-btn");
const themeBtn = document.querySelector("#theme");
const stopwatchSection = document.querySelector(".stopwatch");
const lapsList = document.querySelector(".laps-list");

const hourElement = document.querySelector(".hour");
const minuteElement = document.querySelector(".minute");
const secondsElement = document.querySelector(".second");
const millisecondElement = document.querySelector(".millisecond");

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let stopwatchStarted = false;
let setIntervalId;
let lapCount = 0;

// Start / Pause stopwatch
startStopBtn.addEventListener("click", () => {
    if (!stopwatchStarted) {
        stopwatchStarted = true;
        startStopBtn.textContent = "PAUSE";

        setIntervalId = setInterval(() => {
            milliseconds += 10;
            updateTimer(milliseconds / 10, millisecondElement);

            if (milliseconds === 1000) {
                milliseconds = 0;
                millisecondElement.textContent = "00";
                seconds += 1;
                updateTimer(seconds, secondsElement);
            }

            if (seconds === 60) {
                    seconds = 0;
                    secondsElement.textContent = "00";
                    minutes += 1;
                    updateTimer(minutes, minuteElement);
                }

            if (minutes === 60) {
                minutes = 0;
                minuteElement.textContent = "00";
                hours += 1;

                if (hours === 100) {
                    clearInterval(setIntervalId);
                    alert("Stopwatch cannot render three-digit figures and will now be reset");
                    resetHandler();
                    return;
                }
                updateTimer(hours, hourElement);
            }
        }, 10);
    } else {
        stopTimer();
        startStopBtn.textContent = "RESUME";
    }
});

// Reset
resetBtn.addEventListener("click", resetHandler);

function updateTimer(time, timeElement) {
    const newTime = `0${time}`.slice(-2);
    timeElement.textContent = newTime;
}

function stopTimer() {
    stopwatchStarted = false;
    clearInterval(setIntervalId);
}

function resetHandler() {
    stopTimer();
    startStopBtn.textContent = "START";
    milliseconds = seconds = minutes = hours = 0;
    lapCount = 0;
    lapsList.innerHTML = "";
    hourElement.textContent = minuteElement.textContent = secondsElement.textContent = millisecondElement.textContent = "00";
}

// Theme toggle
function changeTheme() {
    document.body.classList.toggle("dark-mode");
    themeBtn.textContent = document.body.classList.contains("dark-mode")
        ? "Light Mode"
        : "Dark Mode";
}

// Record Lap
function recordLap() {
    if (!stopwatchStarted) return;

    lapCount++;
    const lapTime = `${hourElement.textContent}:${minuteElement.textContent}:${secondsElement.textContent}:${millisecondElement.textContent}`;

    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${lapCount}</span> <span>${lapTime}</span>`;
    lapsList.insertBefore(li, lapsList.firstChild);
}

themeBtn.addEventListener("click", changeTheme);
lapBtn.addEventListener("click", recordLap);