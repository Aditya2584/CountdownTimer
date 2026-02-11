let startDate;
let endDate;
let interval;

const takeTime = document.querySelector("#take-time");
const searchBtn = document.querySelector("#btn");

searchBtn.addEventListener("click", takeInput);

function takeInput() {
    if (!takeTime.value) {
        alert("Please select a date first");
        return;
    }

    startDate = new Date().getTime();
    endDate = new Date(takeTime.value).getTime();

    if (endDate <= startDate) {
        alert("Please select a future date");
        return;
    }

    clearInterval(interval); // clear previous timer if any
    interval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const now = new Date().getTime();

    const distanceCovered = now - endDate;
    const distancePending = endDate - now;

    const oneDay = 24 * 60 * 60 * 1000;
    const oneHour = 60 * 60 * 1000;
    const oneMinute = 60 * 1000;

    const days = Math.floor(distancePending / oneDay);
    const hrs = Math.floor((distancePending % oneDay) / oneHour);
    const mins = Math.floor((distancePending % oneHour) / oneMinute);
    const secs = Math.floor((distancePending % oneMinute) / 1000);

    document.getElementById("days").innerHTML = days >= 0 ? days : "00";
    document.getElementById("hours").innerHTML = hrs >= 0 ? hrs : "00";
    document.getElementById("minutes").innerHTML = mins >= 0 ? mins : "00";
    document.getElementById("seconds").innerHTML = secs >= 0 ? secs : "00";

    const totalDistance = endDate - startDate;
    const percentageDistance = 100 - (distancePending / totalDistance) * 100;

    document.getElementById("progress-bar").style.width =
        Math.min(Math.max(percentageDistance, 0), 100) + "%";

    if (distancePending <= 0) {
        clearInterval(interval);
        document.getElementById("countdown").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
    }
}
