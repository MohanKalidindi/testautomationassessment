import { test as base } from "@playwright/test";
import { expect } from "@playwright/test";
import CheckersPage  from '../pages/checkers.page';
import testData from '../testdata/testData.json'


// Declare the types of fixtures.
type TestFixtures = {
  checkersPage: CheckersPage;
};

// Extend the base test type with the fixture types.
const test = base.extend<TestFixtures>({
  checkersPage: async ({ page }, use) => {
    const checkersPage = new CheckersPage( page );
    await checkersPage.goToHomePage();
    await use(checkersPage);
  },
});

test.describe("Checkers Page Testing", () => {
  test("The Checkers Game", async ({ checkersPage }) => {
     await test.step("Verify Home page title", async () => {
      await expect(checkersPage.page).toHaveTitle(testData.title);
    });
    await test.step("Verify board is exist", async () => {
      await expect(checkersPage.checkersBoard).toBeVisible();
    });
    await test.step("Verify take blue piece message", async () => {
      await checkersPage.takeBluePiece(testData.blueMove);
      await checkersPage.confirmationMessage(testData.takeBluePieceMessage);
    });
    await test.step("Make five moves as orange", async () => {
      for (let i = 0; i < testData.orangeMoves.length; i++) {
        await test.step(`Make move ${i + 1} as orange`, async () => {
          const { initial, final } = testData.orangeMoves[i];
          await checkersPage.takeOrangePieceAndAwaitBlue(initial, final);
        });
      }
    });
    await test.step("Restart the game after five moves", async () => {
      await checkersPage.restartButton.click();
    });
    await test.step("Confirm that the restarting had been successful", async () => {
      expect(
        await checkersPage.page
          .locator(checkersPage.confirmationMessageLocator(testData.startGameMessage))
          .isVisible()
      );
    });
  });
});
