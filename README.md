# BlackJack (21)

A lightweight **Blackjack** web game against the computer built with **Vanilla JavaScript**, HTML5, and CSS3. Start or restart a round, draw cards, or stand to get as close to **21** as possible without going over—once you stand, hit 21, or bust, the computer plays its turn automatically and determines the winner. Created as a hands-on practice project to strengthen core JavaScript fundamentals (turn-based logic, arrays, DOM manipulation, and browser events) without frameworks.

## JavaScript Practices

All game logic lives in `assets/scripts/app.js` and focuses on:

- **Module Pattern (IIFE) & `"use strict"`:** Encapsulates state and functions to avoid polluting the global scope and prevent accidental globals.
- **Modern ES6+:** Uses `const`/`let`, arrow functions, template literals, and array methods (`forEach`, `splice`).
- **Focused Functions:** Splits responsibilities across `createDeck()`, `getCard()`, `cardValue()`, `renderImageCard()`, `systemHit()`, `checkWinner()`, and `restartGame()`, using `Underscore.js` (`_.shuffle`) to shuffle the 52-card deck.
- **DOM & Event Handling:** Caches DOM references up front, dynamically renders card images, manages button states (`disabled`) per turn, and defers winner alerts with `setTimeout` so cards render first.

## Run Locally

Clone the repository and open `index.html` in your browser.
