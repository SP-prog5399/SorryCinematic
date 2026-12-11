const messages = [
    ["Sometimes...", "We make mistakes without realizing."],
    ["I know...", "Some words and actions can hurt."],
    ["Honestly...", "I never wanted to make you feel bad."],
    ["From my heart...", "I genuinely want to say something."],
    ["I'm Sorry...", "I'm truly sorry. Please forgive me."]
];

let current = 0;
let typingTimer;

const title = document.getElementById("message");
const subtitle = document.getElementById("submessage");
const button = document.getElementById("nextBtn");
const music = document.getElementById("bgMusic");

function typeText(element, text, speed) {
    clearInterval(typingTimer);
    element.textContent = "";

    let i = 0;

    typingTimer = setInterval(() => {
        element.textContent += text[i];
        i++;

        if (i >= text.length) {
            clearInterval(typingTimer);
        }
    }, speed);
}

button.addEventListener("click", async () => {

    if (music.paused) {
        music.volume = 0.35;
        music.play().catch(() => {});
    }

    button.disabled = true;

    if (current < messages.length) {

        title.style.opacity = "0";
        subtitle.style.opacity = "0";

        setTimeout(() => {

            typeText(title, messages[current][0], 85);

            setTimeout(() => {
                typeText(subtitle, messages[current][1], 35);
            }, 600);

            title.style.opacity = "1";
            subtitle.style.opacity = "1";

            current++;

            button.textContent =
                current === messages.length
                ? "One Last Thing ❤️"
                : "Continue ♥";

            button.disabled = false;

        }, 500);

    } else {

        clearInterval(typingTimer);

        document.querySelector(".intro").style.display = "none";
        title.style.display = "none";
        subtitle.style.display = "none";
        document.querySelector(".heart-container").style.display = "none";
        button.style.display = "none";

        document.getElementById("finalScene").classList.remove("hidden");
    }
});

// Touch and click floating hearts
document.addEventListener("pointerdown", (e) => {

    const heart = document.createElement("span");

    heart.textContent = "♥";
    heart.className = "float-heart";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1500);
});

// Floating particles
const particles = document.getElementById("particles");

setInterval(() => {

    const p = document.createElement("span");

    p.className = "float-heart";
    p.textContent = "✦";

    p.style.left = Math.random() * 100 + "vw";
    p.style.top = "100vh";
    p.style.fontSize = "12px";

    particles.appendChild(p);

    setTimeout(() => p.remove(), 3000);

}, 500);
