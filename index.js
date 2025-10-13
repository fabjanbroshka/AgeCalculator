const date = document.getElementById('date');
const yearDisplay = document.getElementById('yearDisplay');
const monthDisplay = document.getElementById('monthDisplay');
const dayDisplay = document.getElementById('dayDisplay');
const hourDisplay = document.getElementById('hourDisplay');
const minDisplay = document.getElementById('minDisplay');
const secDisplay = document.getElementById('secDisplay');
const msDisplay = document.getElementById('msDisplay');
const calculateAgeButton = document.getElementById('button');
if (calculateAgeButton !== null) {
    calculateAgeButton.addEventListener('click', function () {
        calculateAge();
    });
}
function calculateAge() {
    if (date === null || !(date instanceof HTMLInputElement)) {
        throw new Error("Date not found");
    }
    if (yearDisplay === null || !(yearDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (monthDisplay === null || !(monthDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (dayDisplay === null || !(dayDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (hourDisplay === null || !(hourDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (minDisplay === null || !(minDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (secDisplay === null || !(secDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    if (msDisplay === null || !(msDisplay instanceof HTMLInputElement)) {
        throw new Error("year not found");
    }
    const currentDate = new Date();
    const dateObj = new Date(date.value);
    let timeMs = currentDate.getTime() - dateObj.getTime();
    const secMs = 1000;
    const minMs = secMs * 60;
    const hourMs = minMs * 60;
    const dayMs = hourMs * 24;
    const monthMs = dayMs * 30;
    const yearMs = dayMs * 365.25;
    const year = Math.floor(timeMs / yearMs);
    timeMs = timeMs % yearMs;
    const month = Math.floor(timeMs / monthMs);
    timeMs = timeMs % monthMs;
    const day = Math.floor(timeMs / dayMs);
    timeMs = timeMs % dayMs;
    const hour = Math.floor(timeMs / hourMs);
    timeMs = timeMs % hourMs;
    const min = Math.round(timeMs / minMs);
    timeMs = timeMs % minMs;
    const sec = Math.round(timeMs / secMs);
    timeMs = timeMs % secMs;
    const ms = Math.round(timeMs / 1000);
    yearDisplay.value = year + " years";
    monthDisplay.value = month + " months";
    dayDisplay.value = day + " days";
    hourDisplay.value = hour + " hours";
    minDisplay.value = min + " minutes";
    secDisplay.value = sec + " seconds";
    msDisplay.value = ms + " milliseconds";
}
export {};
//# sourceMappingURL=index.js.map