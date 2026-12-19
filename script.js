const emojis = [
    "🍎", "🍌", "🍇", "🍉",
    "🍓", "🍒", "🥝", "🍍"
];

const cardContainer = document.getElementById("cardContainer");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let matches = 0;
let seconds = 0;
let timer = null;
let started = false;

function startTimer() {
    if (started) return;
    
    started = true;
    
    timer = setInterval(() => {
        seconds++;
        
        let min = String(
            Math.floor(seconds / 60)
        ).padStart(2, "0");
        
        let sec = String(
            seconds % 60
        ).padStart(2, "0");
        
        timerDisplay.textContent = `${min}:${sec}`;
        
    }, 1000);
}

function createCards() {
    
    cardContainer.innerHTML = "";
    
    let cards = [...emojis, ...emojis];
    
    cards.sort(() => Math.random() - 0.5);
    
    cards.forEach((emoji) => {
        
        const card = document.createElement("div");
        
        card.classList.add("card");
        card.dataset.emoji = emoji;
        card.textContent = emoji;
        
        card.addEventListener("click", flipCard);
        
        cardContainer.appendChild(card);
        
    });
}

function flipCard() {
    
    if (
        lockBoard ||
        this === firstCard ||
        this.classList.contains("matched") ||
        this.classList.contains("flipped")
    ) {
        return;
    }
    
    startTimer();
    
    this.classList.add("flipped");
    
    if (!firstCard) {
        firstCard = this;
        return;
    }
    
    secondCard = this;
    
    moves++;
    movesDisplay.textContent = moves;
    
    checkMatch();
}

function checkMatch() {
    
    let isMatch =
        firstCard.dataset.emoji ===
        secondCard.dataset.emoji;
    
    if (isMatch) {
        
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        
        matches++;
        
        matchesDisplay.textContent = matches;
        
        resetBoard();
        
        if (matches === 8) {
            clearInterval(timer);
            message.textContent =
                `Congratulations! You won in ${moves} moves!`;
        }
        
    } else {
        
        lockBoard = true;
        
        setTimeout(() => {
            
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            
            resetBoard();
            
        }, 1000);
        
    }
}

function resetBoard() {
    
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    
}

function restartGame() {
    
    clearInterval(timer);
    
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    
    moves = 0;
    matches = 0;
    seconds = 0;
    started = false;
    
    movesDisplay.textContent = 0;
    matchesDisplay.textContent = 0;
    timerDisplay.textContent = "00:00";
    
    message.textContent = "";
    
    createCards();
}

document.getElementById("restart")
    .addEventListener("click", restartGame);

createCards();