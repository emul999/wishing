const button = document.getElementById("magicButton");
const popup = document.getElementById("birthdayPopup");
const music = document.getElementById("bgMusic");
const toggleBtn = document.getElementById("themeToggle");
const nameInput = document.getElementById("nameInput");
const wishText = document.getElementById("wishText");

// 🎉 Button click (ALL logic in ONE place)
button.addEventListener("click", () => {
    const name = nameInput.value || "Friend";

    // Set personalized text
    wishText.innerText = `🎂 Happy Birthday ${name}! 🎉`;

    // Show popup
    popup.classList.remove("hidden");

    // Play music
    music.play();

    // Hide popup after 3 sec
    setTimeout(() => {
        popup.classList.add("hidden");
    }, 3000);
});


// 🎈 + 🎆 Click anywhere (balloons + fireworks)
document.addEventListener("click", (e) => {
    for (let i = 0; i < 5; i++) {
        createBalloon(e.clientX, e.clientY);
        createFirework(e.clientX, e.clientY);
    }
});


// 🎈 Balloon function
function createBalloon(x, y) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    const colors = ["red", "blue", "yellow", "green", "pink"];
    balloon.style.background = colors[Math.floor(Math.random() * colors.length)];

    balloon.style.left = x + "px";
    balloon.style.top = y + "px";

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 4000);
}


// 🎆 Firework function
function createFirework(x, y) {
    const firework = document.createElement("div");
    firework.classList.add("firework");

    const colors = ["#ff4d4d", "#ffff66", "#66ff66", "#66ccff", "#ff66cc"];
    firework.style.background = colors[Math.floor(Math.random() * colors.length)];

    firework.style.left = x + "px";
    firework.style.top = y + "px";

    document.body.appendChild(firework);

    setTimeout(() => {
        firework.remove();
    }, 1000);
}


// 🌙 Theme toggle
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});