# The Checkers Game - UI Automated Tests
# The Card Game - API Automated Tests

This repository contains automated tests for the Checkers Game & the card game. The tests were written using Playwright and TypeScript and implemented following steps:

## CHECKERS GAME

1. Navigate to https://www.gamesforthebrain.com/game/checkers/
2. Confirm that the site is up
3. Make five legal moves as orange:
4. Include taking a blue piece
5. Use “Make a move” as confirmation that you can take the next step
6. Restart the game after five moves
7. Confirm that the restarting had been successful

## CARD GAME

1. Navigate to https://deckofcardsapi.com/
2. Confirm the site is up
3. Get a new deck
4. Shuffle it
5. Deal three cards to each of two players
6. Check whether either has blackjack
7. If either has, write out which one does



## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/download/) (v16.x)

### Setup

1. Clone the repository to your local machine.

```bash
git clone https://github.com/MohanKalidindi/testautomationassessment
```

2. Install the project dependencies.

```bash
npm install
```

## Running the Tests

This project uses Playwright, so it allows testing with multiple browser types (Chromium, Firefox, and WebKit).
To run the tests locally, execute the following command:

```bash
npx playwright test
```

This command will run the tests in a headless browser. Setting for headed mode is in playwright.config.ts file.

## Reports

The Playwright HTML report for the tests is available.  You can download the report by clicking on the "playwright-report" link under the "Artifacts" section in each workflow run.

## Implementation

This project uses Playwright for writing end-to-end tests in JavaScript/TypeScript. Playwright is a Node.js library for browser automation. It provides a high-level API to control headless or non-headless browsers.

A page object model is used to structure the tests, making the test code more readable, maintainable, and reusable.
