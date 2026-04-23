const secHand = document.querySelector(".secHand");
const minHand = document.querySelector(".minHand");
const hourHand = document.querySelector(".hourHand");

const degitalClock = document.querySelector("#time");

const setDate = () => {
    const now = new Date();

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hour = now.getHours();

    const secDeg = ((sec / 60) * 360) + 90;
    const minDeg = ((min / 60) * 360) + 90;
    const hourDeg = ((hour / 12) * 360) + 90;
    secHand.style.transform = `rotate(${secDeg}deg)`;
    minHand.style.transform = `rotate(${minDeg}deg)`;
    hourHand.style.transform = `rotate(${hourDeg}deg)`;
    
    degitalClock.textContent = `${hour < 10 ? "0" : ""}${hour}:${min < 10 ? "0" : ""}${min}:${sec < 10 ? "0" : ""}${sec}`;
}

setInterval(setDate, 1000);