import {test, expect} from '@playwright/test';

test.describe('Flipkart Tests', () => { 
    test('Search for a product', async ({ page }) => {
        // Navigate to Flipkart
        await page.goto('https://www.flipkart.com/');   
        // Close the login popup if it appears
        const loginPopup = page.locator('._2QfC02'); 

        if (await loginPopup.isVisible()) {
            await page.click('._2QfC02'); 
        }
        // Search for a product 
        const searchBox = page.locator('input[name="q"]');  
        await searchBox.fill('laptop');
        await searchBox.press('Enter');

        // Wait for search results to load
        await page.waitForSelector('._1AtVbE');
    });