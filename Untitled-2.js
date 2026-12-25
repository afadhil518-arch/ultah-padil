function toggleMusic() {
    const music = document.getElementById("backsound");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play().then(() => {
            button.innerHTML = "🎵 Matikan Musik";
        }).catch(() => {
            alert("File musik tidak ditemukan. Periksa lagu.mp3");
        });
    } else {
        music.pause();
        button.innerHTML = "🎵 Putar Musik";
    }
}