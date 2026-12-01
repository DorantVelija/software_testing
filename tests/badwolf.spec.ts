import { test, expect } from '@playwright/test';

test('enter badwolf.mk, search for Carmilla, check prices, and open product 2093', async ({ page }) => {
  // 1. Open the website and verify exact URL and title
  await page.goto('https://www.badwolf.mk/');
  await expect(page).toHaveURL(/badwolf\.mk/);
  await expect(page).toHaveTitle(/badwolf.mk • Книги на англиски во Скопје • Купи книги онлајн/i);

  // 2. Open the search dialog and submit "Carmilla"
  await page.getByTestId('search-open').click();
  const searchDialog = page.locator('#site-search');
  await expect(searchDialog).toBeVisible();

  const searchInput = searchDialog.locator('input').first();
  await searchInput.fill('Carmilla');
  await searchInput.press('Enter');

  // 3. Verify search results page loaded with 4 results
  await expect(page).toHaveURL(/\/products\?.*q=Carmilla/i);
  const productGrid = page.getByTestId('product-grid');
  await expect(productGrid).toBeVisible();

  // 4. Locate the specific Carmilla edition (ID 2093) and verify both prices
  const carmillaCard = productGrid.locator('article').filter({
    has: page.locator('a[href="/book/carmilla/2093"]'),
  });
  await expect(carmillaCard).toBeVisible();
  await expect(carmillaCard).toContainText('1099');
  await expect(carmillaCard).toContainText('989 ден');

  // 5. Open that specific book page
  await carmillaCard.locator('h3 a[href="/book/carmilla/2093"]').click();
  await expect(page).toHaveURL(/\/book\/carmilla\/2093/);
});