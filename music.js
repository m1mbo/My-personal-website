(function () {
    const trackItems = Array.from(document.querySelectorAll(".track-item"));
    const player = document.getElementById("music-player");
    const titleEl = document.getElementById("now-playing-title");
    const artistEl = document.getElementById("now-playing-artist");

    if (!trackItems.length || !player) return;

    function playTrack(button) {
        const src = button.dataset.src;
        const title = button.dataset.title;
        const artist = button.dataset.artist;

        trackItems.forEach((item) => item.classList.toggle("active", item === button));

        player.src = src;
        player.load();

        if (titleEl) titleEl.textContent = title;
        if (artistEl) artistEl.textContent = artist;

        if (typeof GameSounds !== "undefined") {
            GameSounds.select();
        }

        player.play().catch(() => {});
    }

    trackItems.forEach((button) => {
        button.addEventListener("click", () => playTrack(button));
    });
})();
