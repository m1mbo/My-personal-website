const GameSounds = (function () {
    let ctx = null;

    function ensureContext() {
        if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (ctx.state === "suspended") {
            ctx.resume();
        }
        return ctx;
    }

    function playTone(freq, duration, type = "square", volume = 0.07, delay = 0) {
        const audio = ensureContext();
        const startTime = audio.currentTime + delay;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration + 0.02);
    }

    return {
        init: ensureContext,
        navigate() {
            playTone(520, 0.05, "square", 0.06);
        },
        select() {
            playTone(660, 0.07, "square", 0.07);
            playTone(880, 0.1, "square", 0.06, 0.07);
        },
        start() {
            playTone(392, 0.1, "triangle", 0.08);
            playTone(523, 0.1, "triangle", 0.08, 0.1);
            playTone(659, 0.1, "triangle", 0.08, 0.2);
            playTone(784, 0.18, "triangle", 0.09, 0.3);
        },
    };
})();
