import { test, expect } from '@playwright/test';

test('enter badwolf.mk, search for Carmilla, check prices, and open product 2093', async ({ page }) => {
  // 1. Open the website and wait for SvelteKit hydration to settle
  await page.goto('https://www.badwolf.mk/', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/badwolf\.mk/);
  await expect(page).toHaveTitle(/badwolf\.mk • Книги на англиски во Скопје • Купи книги онлајн/i);

  // 2. Click the search trigger and ensure the <dialog id="site-search"> gets the [open] attribute
  const searchOpenBtn = page.getByTestId('search-open');
  const searchDialog = page.locator('#site-search');

  await expect(async () => {
    await searchOpenBtn.click();
    await expect(searchDialog).toHaveAttribute('open', '', { timeout: 1000 });
  }).toPass({ timeout: 10000 });

  await expect(searchDialog).toBeVisible();

  // 3. Fill "Carmilla" inside the dialog input and submit
  const searchInput = searchDialog.locator('input').first();
  await searchInput.fill('Carmilla');
  await searchInput.press('Enter');

  // 4. Verify search results page loaded
  await expect(page).toHaveURL(/\/products\?.*q=Carmilla/i);
  const productGrid = page.getByTestId('product-grid');
  await expect(productGrid).toBeVisible();

  // 5. Locate the specific Carmilla edition (ID 2093) and verify both prices
  const carmillaCard = productGrid.locator('article').filter({
    has: page.locator('a[href="/book/carmilla/2093"]'),
  });
  await expect(carmillaCard).toBeVisible();
  await expect(carmillaCard).toContainText('1099');
  await expect(carmillaCard).toContainText('989 ден');

  // 6. Open that specific book page
  await carmillaCard.locator('h3 a[href="/book/carmilla/2093"]').click();
  await expect(page).toHaveURL(/\/book\/carmilla\/2093/);
});