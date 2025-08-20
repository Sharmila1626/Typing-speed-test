const sentences = [
    "Never underestimate the power of a good book.",
    "Practice makes perfect, so keep honing your skills.",
    "Technology has revolutionized the way we live and work."
];

let currentSentence = "";
let startTime;
let timerRunning = false;
let correctCharacters = 0;
let totalCharacters = 0;

const sentenceDisplay = document.getElementById("sentence-display");
const typingInput = document.getElementById("typing-input");
const startButton = document.getElementById("start-button");
const wpmSpan = document.getElementById("wpm");
const accuracySpan = document.getElementById("accuracy");

function initializeTest() {
    currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
    sentenceDisplay.textContent = currentSentence;
    typingInput.value = "";
    typingInput.disabled = true;
    wpmSpan.textContent = "0";
    accuracySpan.textContent = "100%";
    startButton.textContent = "Start Test";
    timerRunning = false;
    correctCharacters = 0;
    totalCharacters = 0;
}

function startTest() {
    if (!timerRunning) {
        startTime = new Date().getTime();
        timerRunning = true;
        typingInput.disabled = false;
        typingInput.focus();
        startButton.textContent = "Reset Test";
    } else {
        initializeTest();
    }
}

function calculateResults() {
    const typedText = typingInput.value;
    totalCharacters = typedText.length;
    correctCharacters = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentSentence[i]) {
            correctCharacters++;
        }
    }

    const elapsedSeconds = (new Date().getTime() - startTime) / 1000;
    const elapsedMinutes = elapsedSeconds / 60;

    let wordsTyped = correctCharacters / 5; 
    let wpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;
    wpmSpan.textContent = wpm;

    let accuracy = totalCharacters > 0 ? Math.round((correctCharacters / totalCharacters) * 100) : 100;
    accuracySpan.textContent = `${accuracy}%`;

    if (typedText === currentSentence) {
        typingInput.disabled = true;
        timerRunning = false;
    }
}

typingInput.addEventListener("input", calculateResults);
startButton.addEventListener("click", startTest);

initializeTest();