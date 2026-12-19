
// =================================
// CHRISTMAS SCREEN NAVIGATION
// =================================

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Intro -> Gift
document.getElementById("startBtn").addEventListener("click", () => {
    showScreen("gift");
});

// Gift opening
document.getElementById("giftBox").addEventListener("click", () => {
    const music = document.getElementById("music");

    music.play().then(() => {
        document.getElementById("musicBtn").textContent = "♫";
    }).catch(() => {});

    showScreen("treeScreen");
});

// Next buttons
const nextButtons = document.querySelectorAll(".next-btn");

const nextScreens = [
    "memories",
    "letter",
    "final"
];

nextButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        showScreen(nextScreens[index]);
        if (nextScreens[index] === "final") {
            createHearts();
        }
    });
});

// Replay
document.getElementById("replayBtn").addEventListener("click", () => {
    showScreen("intro");
});

// =================================
// MUSIC CONTROL
// =================================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫";
        } catch (error) {
            console.log("Music could not play:", error);
        }
    } else {
        music.pause();
        musicBtn.textContent = "♪";
    }
});

// =================================
// CHRISTMAS COUNTDOWN
// =================================

function updateCountdown() {
    const now = new Date();

    let year = now.getFullYear();

    let christmas = new Date(year, 11, 25, 0, 0, 0);

    if (now >= christmas) {
        christmas = new Date(year + 1, 11, 25, 0, 0, 0);
    }

    const difference = christmas - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =================================
// MEMORY SLIDESHOW
// =================================

const photos = [
    {
        image: "photo1.avif",
        caption: "Every little moment is special. ♡"
    },
    {
        image: "photo2.jpeg",
        caption: "Some memories stay forever. ✨"
    },
    {
        image: "photo3.jpeg",
        caption: "My favorite moments with you. ❤️"
    }
];

let currentPhoto = 0;

function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;

    const image = document.getElementById("memoryImage");

    image.style.opacity = "0";

    setTimeout(() => {
        image.src = photos[currentPhoto].image;

        document.getElementById("photoCaption").textContent =
            photos[currentPhoto].caption;

        document.getElementById("photoCounter").textContent =
            String(currentPhoto + 1).padStart(2, "0") +
            " / " +
            String(photos.length).padStart(2, "0");

        image.style.opacity = "1";
    }, 200);
}

document.getElementById("prevPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
});

document.getElementById("nextPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
});

// Smooth photo transition
document.getElementById("memoryImage").style.transition =
    "opacity .3s ease";

// =================================
// FALLING SNOW ANIMATION
// =================================

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height;
let snowflakes = [];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createSnow() {
    snowflakes = [];

    for (let i = 0; i < 75; i++) {
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.5 + 0.5,
            speed: Math.random() * 1.3 + 0.4,
            wind: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.7 + 0.2
        });
    }
}

function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > height) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }

        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(drawSnow);
}

resizeCanvas();
createSnow();
drawSnow();

window.addEventListener("resize", () => {
    resizeCanvas();
    createSnow();
});

// =================================
// FINAL HEART ANIMATION
// =================================

function createHearts() {
    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("div");

        heart.textContent = ["❤️", "💗", "✨"][i % 3];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "30";

        document.body.appendChild(heart);

        const animation = heart.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: 2500 + Math.random() * 1500,
            easing: "ease-out"
        });

        animation.onfinish = () => heart.remove();
    }
}

console.log("🎄 A Little Christmas Magic is ready!");
