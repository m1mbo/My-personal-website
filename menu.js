(function () {
    const introScreen = document.getElementById("intro-screen");
    const startBtn = document.getElementById("start-btn");
    const menuItems = Array.from(document.querySelectorAll(".menu-item"));
    const panels = Array.from(document.querySelectorAll(".game-panel"));
    const footerHint = document.querySelector(".game-footer");

    let gameStarted = false;
    let lastMenuIndex = 0;

    const panelNames = {
        about: "About Me",
        gallery: "Gallery",
        music: "Music",
    };

    function dismissIntro() {
        if (gameStarted) return;
        gameStarted = true;
        GameSounds.init();
        GameSounds.start();
        document.body.classList.add("game-started");
        introScreen?.setAttribute("aria-hidden", "true");
        menuItems[0]?.focus();
    }

    function setActivePanel(panelId, playSound = true) {
        const newIndex = menuItems.findIndex((item) => item.dataset.panel === panelId);
        const changed = newIndex !== lastMenuIndex;

        menuItems.forEach((item) => {
            const isActive = item.dataset.panel === panelId;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-current", isActive ? "page" : "false");
        });

        panels.forEach((panel) => {
            const isActive = panel.id === `panel-${panelId}`;
            panel.classList.toggle("active", isActive);
            panel.hidden = !isActive;
        });

        if (footerHint) {
            footerHint.innerHTML =
                `<span class="blink">▸</span> Viewing: ${panelNames[panelId] || "Menu"}`;
        }

        if (playSound && gameStarted && changed) {
            GameSounds.select();
        }

        lastMenuIndex = newIndex;
    }

    function startGame() {
        dismissIntro();
        setActivePanel("about", false);
    }

    startBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        startGame();
    });
    introScreen?.addEventListener("click", startGame);

    menuItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            if (!gameStarted) return;
            setActivePanel(item.dataset.panel);
        });

        item.addEventListener("mouseenter", () => {
            if (!gameStarted) return;
            menuItems.forEach((btn, i) => btn.classList.toggle("hovered", i === index));
            if (index !== lastMenuIndex) {
                GameSounds.navigate();
            }
        });

        item.addEventListener("mouseleave", () => {
            menuItems.forEach((btn) => btn.classList.remove("hovered"));
        });
    });

    document.addEventListener("keydown", (event) => {
        if (!gameStarted) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                startGame();
            }
            return;
        }

        const currentIndex = menuItems.findIndex((item) => item.classList.contains("active"));
        if (currentIndex < 0) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            const next = (currentIndex + 1) % menuItems.length;
            GameSounds.navigate();
            setActivePanel(menuItems[next].dataset.panel, false);
            menuItems[next].focus();
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            const prev = (currentIndex - 1 + menuItems.length) % menuItems.length;
            GameSounds.navigate();
            setActivePanel(menuItems[prev].dataset.panel, false);
            menuItems[prev].focus();
        }

        if (event.key === "Enter" && document.activeElement.classList.contains("menu-item")) {
            setActivePanel(document.activeElement.dataset.panel);
        }
    });

    setActivePanel("about", false);
})();
