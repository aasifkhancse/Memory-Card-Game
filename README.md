
# 🧠 Memory Card Game | HTML, CSS & JavaScript

A fun and interactive Memory Card Game developed using HTML, CSS, and JavaScript. The game challenges players to find matching emoji pairs by flipping cards. It includes move tracking, a timer, match counting, restart functionality, and responsive styling for mobile and desktop devices.

---

## 📌 Overview

The Memory Card Game is a browser-based game designed to improve memory and concentration through an interactive card-matching experience.

Players flip two cards at a time to find matching emoji pairs. If both cards match, they remain visible. If they do not match, the cards flip back automatically.

The game tracks the total number of moves, elapsed time, and successfully matched pairs. Players win by matching all eight pairs.

---

## 🚀 Features

- 🃏 **Card Matching:** Flip cards to discover matching emoji pairs.
- 🍎 **Emoji Cards:** Uses different fruit emojis as matching symbols.
- 🔀 **Random Shuffle:** Shuffles cards whenever a new game starts.
- 🎯 **Move Counter:** Tracks the total number of attempts.
- ⏱️ **Game Timer:** Measures the time taken to complete the game.
- 🏆 **Match Counter:** Displays successfully matched pairs.
- ✨ **Flip Animation:** Provides smooth card interactions.
- 🔒 **Match Validation:** Prevents already matched cards from being selected.
- 🔄 **Restart Game:** Resets the game, timer, moves, and matches.
- 📱 **Responsive Design:** Supports mobile, tablet, and desktop screens.
- 🎉 **Winning Message:** Displays a congratulatory message after completing the game.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Game structure and layout |
| CSS3 | Styling, grid layout, and animations |
| JavaScript | Game logic and interactions |
| CSS Grid | Card arrangement |
| DOM Manipulation | Dynamic card creation and updates |
| JavaScript Events | Handling card clicks and restart actions |
| setInterval() | Game timer functionality |
| setTimeout() | Delayed card flipping |
| Array Methods | Card duplication and random shuffling |
| Emoji | Visual card symbols |

---

## 📂 Project Structure

```text
Memory-Card-Game/
│
├── index.html
├── style.css
├── script.js
├── LICENSE
└── README.md
```

### 📄 File Description

| File | Description |
|---|---|
| index.html | Contains the HTML structure of the game |
| style.css | Contains responsive styling and card animations |
| script.js | Handles game logic, matching, timer, and restart functionality |
| LICENSE | MIT License information |
| README.md | Project documentation |

---

## ⚙️ Installation and Setup

### 📋 Prerequisites

Ensure the following tools are available:

- Web browser (Google Chrome, Firefox, Edge, etc.).
- Visual Studio Code or another code editor.
- Basic knowledge of HTML, CSS, and JavaScript.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aasifkhancse/Memory-Card-Game.git
```

### 2️⃣ Navigate to the Project Directory

```bash
cd Memory-Card-Game
```

### 3️⃣ Open the Project

Open the project folder in Visual Studio Code.

### 4️⃣ Run the Application

Open `index.html` in your web browser.

Alternatively, use the Live Server extension in Visual Studio Code.

---

## 🎮 How to Play

1. Open the Memory Card Game in your browser.
2. Click on any card to reveal its emoji.
3. Select another card to find its matching pair.
4. If both cards match, they remain visible.
5. If the cards do not match, they flip back automatically.
6. Continue matching all eight pairs.
7. Track your moves, time, and matched pairs.
8. Complete all pairs to win the game.
9. Click the Restart Game button to play again.

---

## 🔄 Application Workflow

```text
             Game Start
                 |
                 v
          Create 16 Cards
                 |
                 v
           Shuffle Cards
                 |
                 v
          Display Card Grid
                 |
                 v
          Player Clicks Card
                 |
                 v
          Reveal First Card
                 |
                 v
         Reveal Second Card
                 |
                 v
          Compare Card Values
                 |
          +------+------+
          |             |
          v             v
       Matched       Not Matched
          |             |
          v             v
     Keep Visible    Flip Back
          |             |
          +------+------+
                 |
                 v
         Update Game Stats
                 |
                 v
        Check All 8 Matches
                 |
          +------+------+
          |             |
          v             v
        Complete      Continue
          |             |
          v             |
      Show Win Message  |
                        |
                        +----> Next Turn
```

---

## 🧩 Game Logic

The game uses JavaScript to manage card creation, shuffling, flipping, matching, and score tracking.

### 🍎 1. Emoji Collection

Eight different emojis are used to create sixteen cards.

```javascript
const emojis = [
    "🍎", "🍌", "🍇", "🍉",
    "🍓", "🍒", "🥝", "🍍"
];
```

### 🔀 2. Card Shuffling

Each emoji is duplicated to create matching pairs. The cards are then shuffled randomly.

```javascript
let cards = [...emojis, ...emojis];

cards.sort(() => Math.random() - 0.5);
```

### 🃏 3. Card Flipping

The `flipCard()` function handles card selection and prevents invalid clicks.

### 🎯 4. Match Checking

The `checkMatch()` function compares the emoji values of the selected cards.

- Matching cards remain visible.
- Non-matching cards flip back after a short delay.

### ⏱️ 5. Timer Management

The `setInterval()` function updates the game timer every second.

### 🔄 6. Restart Functionality

The `restartGame()` function resets all game variables and creates a new shuffled card arrangement.

---

## 💻 Game Interface

The application provides the following game information:

```text
========================================
             MEMORY CARD GAME
========================================

        Find all matching pairs!

Moves: 0       Time: 00:00       Matches: 0/8

       [ ? ] [ ? ] [ ? ] [ ? ]

       [ ? ] [ ? ] [ ? ] [ ? ]

       [ ? ] [ ? ] [ ? ] [ ? ]

       [ ? ] [ ? ] [ ? ] [ ? ]

             RESTART GAME

========================================
```

---

## 🎯 Core Programming Concepts

This project demonstrates practical knowledge of:

- HTML document structure.
- CSS selectors and properties.
- Flexbox and CSS Grid.
- Responsive web design.
- JavaScript variables and functions.
- Arrays and array methods.
- Spread operator.
- Random number generation.
- DOM manipulation.
- Event listeners.
- Conditional statements.
- setInterval() and setTimeout().
- Class manipulation using classList.
- Game state management.
- Basic algorithm implementation.

---

## 🔮 Future Enhancements

The game can be improved with additional features:

- 🎚️ Multiple difficulty levels.
- 🏅 High-score tracking.
- 💾 Save best scores using Local Storage.
- 🔊 Sound effects for card flipping and matching.
- 🎨 Multiple card themes.
- ⏳ Countdown challenge mode.
- 🌟 Different card categories.
- 📊 Player performance statistics.
- 🥇 Leaderboard functionality.
- 🎭 Advanced card flip animations.

---

## 📸 Screenshots

Add your project screenshots here.

```markdown
![Memory Card Game](img.jpg)
```

---

## 👨‍💻 Author

**Aasif Khan**

- 🐙 GitHub Profile: [@aasifkhancse](https://github.com/aasifkhancse)
- 📂 Project Repository: [Memory Card Game](https://github.com/aasifkhancse/Memory-Card-Game)

---

## 📜 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ star on GitHub.

Your support and feedback are appreciated!
