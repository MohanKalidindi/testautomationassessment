import { expect, test } from "@playwright/test";
import { DeckApi } from "../api/deck.api";

test.describe("The Card Game API Testing", () => {
  const deckApi = new DeckApi();
  /**
   * Test Case: The Card Game Exercise - Scenario 1
   * Step 1: Get a new deck with shuffle - Verify the deck_id is defined
   * Step 2: Shuffle it - Reshuffle the deck and verify the deck_id is the same
   * Step 3: Deal three cards to each of two players
   * Step 4: Check whether either has blackjack
   * Step 5: If either has, write out which one does
   */
  test("Test Case: The Card Game Exercise - Scenario 1", async ( {page}) => {
    let newShuffledDeck;
    let player1;
    let player2;
    let player1Blackjack;
    let player2Blackjack;
     await test.step("Step 1: Navigate and confirm the site is up", async () => {
       await page.goto("https://deckofcardsapi.com/");
         // Assert the page title is visible and contains correct text
       const titleLocator = page.locator('h1.title');
       await expect(titleLocator).toBeVisible();
       await expect(titleLocator).toHaveText('Deck of Cards');
    });
    await test.step("Step 1: Get a new deck with shuffle - Verify the deck_id is defined", async () => {
      newShuffledDeck = await deckApi.createShuffledDeck("GET", 1);
      expect(newShuffledDeck.success).toBe(true);
      expect(newShuffledDeck.deck_id).toBeDefined();
    });

    await test.step("Step 2: Shuffle it - Reshuffle the deck and verify the deck_id is the same", async () => {
      const shuffleDeck = await deckApi.reshuffleDeck(newShuffledDeck.deck_id);
      expect(shuffleDeck.success).toBe(true);
      expect(shuffleDeck.deck_id).toBeDefined();
      expect(shuffleDeck.deck_id).toBe(newShuffledDeck.deck_id);
    });

    await test.step("Step 3: Deal three cards to each of two players", async () => {
      const numberOfCards = 3;
      player1 = await deckApi.drawCards(newShuffledDeck.deck_id, numberOfCards);
      expect(player1.success).toBe(true);
      expect(player1.deck_id).toBeDefined();
      expect(player1.cards.length).toBe(numberOfCards);

      player2 = await deckApi.drawCards(newShuffledDeck.deck_id, numberOfCards);
      expect(player2.success).toBe(true);
      expect(player2.deck_id).toBeDefined();
      expect(player2.cards.length).toBe(numberOfCards);
    });

    await test.step("Step 4: Check whether either has blackjack", async () => {
      player1Blackjack = await deckApi.isBlackjack(player1.cards);
      player2Blackjack = await deckApi.isBlackjack(player2.cards);
    });

    await test.step("Step 5: If either has, write out which one does", async () => {
      const result = deckApi.checkForBlackjack(
        player1Blackjack,
        player2Blackjack
      );
      console.log(result);
    });
  });
});
