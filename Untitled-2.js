
const secretPassword = "261205";

const music = document.getElementById("backsound");
const musicButton = document.getElementById("musicButton");

function unlock() {
    const password = document.getElementById("password").value;

    if (password === secretPassword) {
        document.getElementById("lockscreen").style.display = "none";
        document.getElementById("main").style.display = "block";

        musicButton.style.display = "block";

        music.play()
            .then(() => {
                musicButton.innerHTML = "🎵 Matikan Musik";
            })
            .catch((error) => {
                musicButton.innerHTML = "🎵 Putar Musik";
                console.error("Musik gagal diputar:", error);
            });

    } else {
        document.getElementById("error").innerText =
            "Password salah, coba lagi ya sayang 🥺";
    }
}

function toggleMusic() {
    if (music.paused) {
        music.play()
            .then(() => {
                musicButton.innerHTML = "🎵 Matikan Musik";
            })
            .catch(() => {
                alert("Musik belum bisa diputar. Periksa file lagu.mp3.");
            });
    } else {
        music.pause();
        musicButton.innerHTML = "🎵 Putar Musik";
    }
}

function openLetter() {
    const letter = document.getElementById("letter");

    letter.style.display =
        letter.style.display === "block" ? "none" : "block";
}

document.getElementById("password")
.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        unlock();
    }
});

setInterval(function() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerHTML = ["❤️","💗","💕","💖","💘"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}, 500);
