import { test, expect } from '@playwright/test';

test.describe('CryptoPulse E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the homepage with market data', async ({ page }) => {
    // Check title
    await expect(page).toHaveTitle(/CryptoPulse/);
    
    // Check header
    await expect(page.getByText('CryptoPulse')).toBeVisible();
    
    // Check navigation
    await expect(page.getByText('Market')).toBeVisible();
    await expect(page.getByText('Watchlist')).toBeVisible();
  });

  test('should search for coins', async ({ page }) => {
    // Wait for coins to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Search for Bitcoin
    const searchInput = page.getByPlaceholder(/search/i);
    await searchInput.fill('bitcoin');
    
    // Should filter results
    await expect(page.getByText('Bitcoin', { exact: true })).toBeVisible();
  });

  test('should add and remove coins from watchlist', async ({ page }) => {
    // Wait for coins to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Click watchlist button for first coin
    const firstWatchlistBtn = page.locator('button[aria-label*="watchlist"]').first();
    await firstWatchlistBtn.click();
    
    // Navigate to watchlist
    await page.getByText('Watchlist').click();
    
    // Should see coin in watchlist
    await expect(page.getByText(/tracking/i)).toBeVisible();
    
    // Remove from watchlist
    const removeBtn = page.locator('button[aria-label*="Remove"]').first();
    await removeBtn.click();
    
    // Should show empty state
    await expect(page.getByText(/watchlist is empty/i)).toBeVisible();
  });

  test('should navigate to coin detail page', async ({ page }) => {
    // Wait for coins to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Click on first coin
    const firstCoinLink = page.locator('a[href^="/coin/"]').first();
    await firstCoinLink.click();
    
    // Should navigate to detail page
    await expect(page).toHaveURL(/\/coin\/.+/);
    
    // Should show coin details
    await expect(page.getByText('Price Chart')).toBeVisible();
    await expect(page.getByText('Market Cap')).toBeVisible();
  });

  test('should toggle dark/light mode', async ({ page }) => {
    // Find theme toggle button
    const themeToggle = page.locator('button[aria-label="Toggle theme"]');
    
    // Get initial theme
    const html = page.locator('html');
    const initialClass = await html.getAttribute('class');
    
    // Toggle theme
    await themeToggle.click();
    
    // Theme should change
    await page.waitForTimeout(100);
    const newClass = await html.getAttribute('class');
    expect(newClass).not.toBe(initialClass);
  });

  test('should switch between list and grid views', async ({ page }) => {
    // Wait for coins to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Should start in list view (table visible)
    await expect(page.locator('table')).toBeVisible();
    
    // Click grid view button
    const gridViewBtn = page.locator('button[aria-label="Grid view"]');
    await gridViewBtn.click();
    
    // Should switch to grid view
    await expect(page.locator('table')).not.toBeVisible();
    await expect(page.locator('.grid')).toBeVisible();
  });

  test('should handle pagination', async ({ page }) => {
    // Wait for coins to load
    await page.waitForSelector('table', { timeout: 10000 });
    
    // Click next page
    const nextBtn = page.getByRole('button', { name: /next/i });
    await nextBtn.click();
    
    // Wait for page to load
    await page.waitForTimeout(1000);
    
    // Should show page 2
    await expect(page.getByText(/page 2/i)).toBeVisible();
    
    // Previous button should be enabled
    const prevBtn = page.getByRole('button', { name: /previous/i });
    await expect(prevBtn).toBeEnabled();
  });
});
