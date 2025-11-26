// WORD REALMS - FINAL GAME.JS (JPEG UYUMLU)

// Global variables
let currentLevel = 1;
let foundWords = [];
let extraWords = [];
let dragging = false;
let selectedLetters = [];
let currentWord = "";

// Load levels
let LEVELS = [];

fetch("levels.json")
    .then(res => res.json())
    .then(data => {
        LEVELS = data;
        loadLevel(currentLevel);
    });

// ELEMENTS
const gridContainer = document.getElementById("grid");
const wheel = document.getElementById("wheel");
const wordMeaningBox = document.getElementById("meaning");
const foundBtn = document.getElementById("foundWordsBtn");
const foundListBox = document.getElementById("foundList");
const levelNumberBox = document.getElementById("levelNumber");

// JPEG DOSYA DESTEKLİ ARKA PLANLAR
document.body.style.backgroundImage = "url('assets/game-bg.jpeg')";
document.getElementById("splash").style.backgroundImage = "url('assets/splash.jpeg')";

// Start game
function loadLevel(level) {
    const lvl = LEVELS[level - 1];
    if (!lvl) return;

    levelNumberBox.innerText = level;

    gridContainer.innerHTML = "";
    wheel.innerHTML = "";
    foundListBox.innerHTML = "";

    foundWords = [];
    extraWords = [];
    selectedLetters = [];
    currentWord = "";

    // Create grid
    lvl.grid.forEach(row => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "row";

        row.forEach(letter => {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.innerText = letter !== "-" ? letter : "";
            rowDiv.appendChild(cell);
        });

        gridContainer.appendChild(rowDiv);
    });

    // Create wheel
    lvl.letters.forEach(l => {
        const b = document.createElement("div");
        b.className = "wheel-letter";
        b.innerText = l;
        b.addEventListener("touchstart", startDrag);
        b.addEventListener("mousedown", startDrag);
        wheel.appendChild(b);
    });
}

// Dragging
function startDrag(e) {
    dragging = true;
    selectLetter(e.target);
    document.addEventListener("touchmove", dragMove);
    document.addEventListener("mousemove", dragMove);
    document.addEventListener("touchend", stopDrag);
    document.addEventListener("mouseup", stopDrag);
}

function dragMove(e) {
    if (!dragging) return;

    const touch = e.touches ? e.touches[0] : e;
    const el = document.elementFromPoint(touch.clientX, touch.clientY);

    if (el && el.classList.contains("wheel-letter") && !selectedLetters.includes(el)) {
        selectLetter(el);
    }
}

function stopDrag() {
    dragging = false;
    checkWord();
    selectedLetters = [];
    currentWord = "";
    document.querySelectorAll(".wheel-letter").forEach(l => l.classList.remove("active"));
}

function selectLetter(el) {
    selectedLetters.push(el);
    el.classList.add("active");
    currentWord += el.innerText;
}

// Word validation
function checkWord() {
    const lvl = LEVELS[currentLevel - 1];

    if (lvl.words[currentWord]) {
        if (!foundWords.includes(currentWord)) {
            foundWords.push(currentWord);
            showMeaning(currentWord, lvl.words[currentWord]);

            fillGridWord(currentWord, lvl);
            levelCompleteCheck(lvl);
        }
    } else {
        if (!extraWords.includes(currentWord)) {
            extraWords.push(currentWord);
        }
    }
}

// Fill grid word
function fillGridWord(word, lvl) {
    gridContainer.querySelectorAll(".cell").forEach(cell => {
        if (cell.innerText === "") return;
        if (lvl.answerMap[cell.innerText] === word) {
            cell.classList.add("solved");
        }
    });
}

// Show meaning
function showMeaning(word, meaning) {
    wordMeaningBox.innerHTML = `<b>${word}:</b> ${meaning}`;
}

// Check level end
function levelCompleteCheck(lvl) {
    if (foundWords.length === Object.keys(lvl.words).length) {
        showLevelCompleteEffect();
        setTimeout(() => {
            currentLevel++;
            loadLevel(currentLevel);
        }, 1800);
    }
}

// Pop-up effect
function showLevelCompleteEffect() {
    const fx = document.getElementById("effect");
    fx.classList.add("show");
    setTimeout(() => fx.classList.remove("show"), 1500);
}

// Show found words
foundBtn.addEventListener("click", () => {
    foundListBox.innerHTML = "";

    foundWords.forEach(w => {
        const li = document.createElement("div");
        li.className = "found-item";
        li.innerText = w;
        foundListBox.appendChild(li);
    });
});