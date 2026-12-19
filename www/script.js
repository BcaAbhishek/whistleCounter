
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

const countDisplay = document.getElementById("count");
const statusText = document.getElementById("status");
const levelBar = document.getElementById("level");
const frequencyDisplay = document.getElementById("frequency");

let count = Number(localStorage.getItem("whistleCount")) || 0;

let audioContext;
let analyser;
let microphone;
let mediaStream;
let animationId;

// Detection settings: initial values for testing
const SETTINGS = {
    minFrequency: 700,
    maxFrequency: 5000,
    minVolume: 0.015,
    minPeak: 85,
    minPeakRatio: 4.5,
    stableTolerance: 0.18,
    minDuration: 350,
    rearmDelay: 900,
    cooldown: 1800
};

let candidateStart = 0;
let lastCandidateTime = 0;
let previousFrequency = 0;
let lastDetection = 0;
let whistleLocked = false;

function updateCounter() {
    countDisplay.textContent = count;
    localStorage.setItem("whistleCount", count);
}

function resetDetection() {
    candidateStart = 0;
    lastCandidateTime = 0;
    previousFrequency = 0;
    whistleLocked = false;
}

async function startListening() {
    try {
        statusText.textContent = "Requesting microphone...";

        mediaStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });

        audioContext = new AudioContext();

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        microphone = audioContext.createMediaStreamSource(mediaStream);

        analyser = audioContext.createAnalyser();
        analyser.fftSize = 4096;
        analyser.smoothingTimeConstant = 0.15;

        microphone.connect(analyser);

        resetDetection();

        startBtn.disabled = true;
        stopBtn.disabled = false;

        statusText.textContent = "Listening for cooker whistles...";

        monitorAudio();

    } catch (error) {
        console.error(error);
        statusText.textContent = "Microphone error: " + error.message;

        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            mediaStream = null;
        }
    }
}

function monitorAudio() {
    const timeData = new Uint8Array(analyser.fftSize);
    const frequencyData = new Uint8Array(analyser.frequencyBinCount);

    function update() {
        const now = performance.now();

        analyser.getByteTimeDomainData(timeData);
        analyser.getByteFrequencyData(frequencyData);

        // Measure sound volume (RMS)
        let sum = 0;

        for (let i = 0; i < timeData.length; i++) {
            const sample = (timeData[i] - 128) / 128;
            sum += sample * sample;
        }

        const rms = Math.sqrt(sum / timeData.length);

        levelBar.style.width =
            Math.min(rms * 300, 100) + "%";

        // Find dominant frequency in our detection range
        const binWidth = audioContext.sampleRate / analyser.fftSize;

        const minBin = Math.ceil(SETTINGS.minFrequency / binWidth);
        const maxBin = Math.min(
            Math.floor(SETTINGS.maxFrequency / binWidth),
            frequencyData.length - 1
        );

        let peak = 0;
        let peakBin = 0;
        let total = 0;
        let samples = 0;

        for (let i = minBin; i <= maxBin; i++) {
            const value = frequencyData[i];

            total += value;
            samples++;

            if (value > peak) {
                peak = value;
                peakBin = i;
            }
        }

        const average = samples ? total / samples : 0;
        const peakRatio = average > 0 ? peak / average : 0;

        const dominantFrequency = peakBin * binWidth;

        frequencyDisplay.textContent =
            dominantFrequency.toFixed(0) + " Hz";

        // Initial whistle-like sound test
        const loudEnough = rms > SETTINGS.minVolume;
        const strongPeak = peak > SETTINGS.minPeak;
        const tonalSound = peakRatio > SETTINGS.minPeakRatio;

        const validSound =
            loudEnough && strongPeak && tonalSound;

        const frequencyStable =
            previousFrequency === 0 ||
            Math.abs(dominantFrequency - previousFrequency) /
            previousFrequency < SETTINGS.stableTolerance;

        const possibleWhistle = validSound && frequencyStable;
        console.log({
            rms: rms.toFixed(4),
            peak: peak,
            peakRatio: peakRatio.toFixed(2),
            frequency: dominantFrequency.toFixed(0),
            loudEnough,
            strongPeak,
            tonalSound,
            frequencyStable,
            possibleWhistle
        });

        if (possibleWhistle) {
            if (candidateStart === 0) {
                candidateStart = now;
            }

            lastCandidateTime = now;
            previousFrequency = dominantFrequency;

            const duration = now - candidateStart;

            if (
                duration >= SETTINGS.minDuration &&
                !whistleLocked &&
                now - lastDetection >= SETTINGS.cooldown
            ) {
                count++;
                updateCounter();

                lastDetection = now;
                whistleLocked = true;

                statusText.textContent = "Whistle detected!";
            } else if (!whistleLocked) {
                statusText.textContent = "Possible whistle...";
            }

        } else {
            candidateStart = 0;
            previousFrequency = 0;

            if (
                whistleLocked &&
                now - lastCandidateTime > SETTINGS.rearmDelay
            ) {
                whistleLocked = false;
            }

            if (!whistleLocked) {
                statusText.textContent = "Listening for cooker whistles...";
            }
        }

        animationId = requestAnimationFrame(update);
    }

    update();
}

function stopListening() {
    cancelAnimationFrame(animationId);

    if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
        mediaStream = null;
    }

    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }

    microphone = null;
    analyser = null;

    resetDetection();

    levelBar.style.width = "0%";

    startBtn.disabled = false;
    stopBtn.disabled = true;

    statusText.textContent = "Microphone is inactive";
    frequencyDisplay.textContent = "-- Hz";
}

resetBtn.addEventListener("click", () => {
    if (confirm("Reset whistle count?")) {
        count = 0;
        updateCounter();
        resetDetection();
        statusText.textContent = "Counter reset";
    }
});

startBtn.addEventListener("click", startListening);
stopBtn.addEventListener("click", stopListening);

updateCounter();
