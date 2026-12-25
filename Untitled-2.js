
// PASSWORD RAHASIA
const secretPassword = "261205";

// MEMBUKA HALAMAN UTAMA
function unlock() {
    const password = document.getElementById("password").value;
    const music = document.getElementById("backsound");
    const musicButton = document.getElementById("musicButton");

    if (password === secretPassword) {
        document.getElementById("lockscreen").style.display = "none";
        document.getElementById("main").style.display = "block";

        musicButton.style.display = "block";

        // MEMUTAR MUSIK OTOMATIS
        music.volume = 1;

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

// TOMBOL PLAY DAN PAUSE MUSIK
function toggleMusic() {
    const music = document.getElementById("backsound");
    const musicButton = document.getElementById("musicButton");

    if (music.paused) {
        music.play()
            .then(() => {
                musicButton.innerHTML = "🎵 Matikan Musik";
            })
            .catch((error) => {
                console.error("Musik gagal diputar:", error);
                alert("Musik gagal diputar. Periksa file lagu.mp3.");
            });
    } else {
        music.pause();
        musicButton.innerHTML = "🎵 Putar Musik";
    }
}

// MEMBUKA SURAT CINTA
function openLetter() {
    const letter = document.getElementById("letter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
}

// ENTER UNTUK MEMBUKA PASSWORD
document.getElementById("password")
.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlock();
    }
});

// ANIMASI HATI MELAYANG
setInterval(function() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = ["❤️", "💗", "💕", "💖", "💘"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 500);
