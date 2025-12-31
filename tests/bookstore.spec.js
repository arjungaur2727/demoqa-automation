import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';
dotenv.config();

class DemoQABookStoreTest {
  constructor(page) {
    this.page = page;
  }

  // Navigate to Home Page of DemoQA
  async navigateToDemoQA() {
    const baseUrl = process.env.BASE_URL || 'https://demoqa.com';
    await this.page.goto(baseUrl, { 
      waitUntil: 'domcontentloaded',
      timeout: parseInt(process.env.TIMEOUT) || 15000 
    });
    
    await this.page.waitForSelector('h5:has-text("Book Store Application")', {
      timeout: 8000
    });
    
    console.log(`Done - Navigated to ${baseUrl}`);
  }

  // Navigate to Book Store Application section
  async navigateToBookStoreApplication() {
    await this.page.click('text=Book Store Application');
    
    // Wait for the books page content to load (search box and login button visible)
    await this.page.waitForSelector('input[placeholder*="search"], input[placeholder*="Search"]', { timeout: 10000 });
    await this.page.waitForSelector('#login', { timeout: 5000 });
    
    console.log('Done -  Navigated to Book Store Application');
  }

  // Login with user credentials
  async loginUser(username, password) {
    // Navigate directly to login page
    const baseUrl = process.env.BASE_URL || 'https://demoqa.com';
    await this.page.goto(`${baseUrl}/login`, { 
      waitUntil: 'domcontentloaded',
      timeout: 15000 
    });
    console.log('Done -  Navigated to login page');
    
    // Wait for login form to be visible
    await this.page.waitForSelector('#userName', { timeout: 5000 });
    
    // Enter username and password
    await this.page.fill('#userName', username);
    await this.page.fill('#password', password);
    
    // Click the Login submit button
    await this.page.locator('#login').click();
    
    await this.page.waitForSelector('.profile-wrapper, button:has-text("Log out")', { timeout: 15000 });
    
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/profile')) {
      throw new Error('Login failed - not redirected to profile page');
    }
    console.log(`Done -  Logged in with username: ${username}`);
  }

  // Validate successful login by checking username display and logout button  
  async validateLoginSuccess(expectedUsername) {
    await this.page.waitForTimeout(2000);
    
    // Look for the username display
    const usernameDisplay = this.page.locator(`text=${expectedUsername.toLowerCase()}`).first();
    await expect(usernameDisplay).toBeVisible({ timeout: 5000 });
    
    const logoutButton = this.page.locator('text=Log out');
    await expect(logoutButton).toBeVisible();
    
    console.log('Done -  Login validation successful - username and logout button verified');
  }

  // Click on Bookstore button to navigate to book listing
  async clickBookStoreButton() {
    const currentUrl = this.page.url();
    
    if (currentUrl.includes('/books')) {
      console.log('Done -  Already on Book Store page');
      return;
    }
    
    // Try clicking "Go To Book Store" button first (from profile page)
    const goToBookStoreBtn = this.page.locator('text=Go To Book Store');
    if (await goToBookStoreBtn.isVisible()) {
      await goToBookStoreBtn.click();
      // Wait for search box
      await this.page.waitForSelector('input[placeholder*="search"], #searchBox', { timeout: 10000 });
    } else {
      // If not found, click on Book Store from sidebar
      await this.page.click('text=Book Store');
      await this.page.waitForSelector('input[placeholder*="search"], #searchBox', { timeout: 10000 });
    }
    
    console.log('Done -  Navigated to Book Store page');
  }

  // Search for a book by title
  async searchBook(bookTitle) {
    const searchBox = this.page.locator('input[placeholder*="search"], #searchBox, input[type="text"]').first();
    await searchBox.waitFor({ timeout: 5000 });
    
    // Clear any existing text and enter search term
    await searchBox.fill('');
    await searchBox.fill(bookTitle);
    
    await this.page.waitForTimeout(3000);
    console.log(`Done -  Searched for: "${bookTitle}"`);
  }

  // Validate search result contains the expected book
  async validateSearchResult(expectedBookTitle) {

    await this.page.waitForSelector('.rt-tbody .rt-tr-group, table tbody tr', { timeout: 8000 });
    
    // Get the first row of results
    const firstRow = this.page.locator('.rt-tbody .rt-tr-group').first();
    
    await firstRow.waitFor({ timeout: 5000 });
    
    // Extracting book details
    const titleElement = firstRow.locator('.rt-td').nth(1).locator('a');
    const authorElement = firstRow.locator('.rt-td').nth(2);
    const publisherElement = firstRow.locator('.rt-td').nth(3);
    
    // Wait for elements to be visible
    await titleElement.waitFor({ timeout: 5000 });
    await authorElement.waitFor({ timeout: 5000 });
    await publisherElement.waitFor({ timeout: 5000 });
    
    // Get text content
    const title = (await titleElement.textContent())?.trim() || '';
    const author = (await authorElement.textContent())?.trim() || '';
    const publisher = (await publisherElement.textContent())?.trim() || '';
    
    // Validate that the search result contains the expected book
    expect(title.toLowerCase()).toContain(expectedBookTitle.toLowerCase());
    
    console.log('Done -  Search result validated - book found');
    console.log(`  Title: ${title}`);
    console.log(`  Author: ${author}`);
    console.log(`  Publisher: ${publisher}`);
    
    return { title, author, publisher };
  }

  // Write book details to a text file
  async writeBookDetailsToFile(bookDetails, filename = null) {
    // Use filename from environment variable if available
    const outputPath = filename || process.env.OUTPUT_FILE || 'test-results/book_details.txt';
    
    const content = `Book Details:
        Title: ${bookDetails.title}
        Author: ${bookDetails.author}
        Publisher: ${bookDetails.publisher}
        Date: ${new Date().toISOString()}
        `;
    
    // Ensure the directory exists
    const filePath = path.join(process.cwd(), outputPath);
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Done -  Book details written to file: ${filePath}`);
  }

  // Logout from the application
  async logout() {
    // Check if we're already on profile page
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/profile')) {
      // Navigate to profile page first
      await this.page.click('text=Profile');
      await this.page.waitForURL('**/profile', { timeout: 30000 });
    }
    
    // Click logout button using role-based selector
    await this.page.getByRole('button', { name: 'Log out' }).click();
    
    // Wait for redirect to login page
    await this.page.waitForURL('**/login', { timeout: 50000 });
    console.log('Done -  Successfully logged out');
  }
}

// ============================================================================
// TEST SUITE
// ============================================================================

test.describe('DemoQA Book Store Application - UI Assignment', () => {
  
  // Main Test: Complete Book Store Flow. It covers all requirements from the UI assignment
  test('Complete Book Store Test Flow', async ({ page }) => {
    const bookStoreTest = new DemoQABookStoreTest(page);
    
    // Get configuration from environment variables
    const username = process.env.DEMOQA_USERNAME || 'Arjun';
    const password = process.env.DEMOQA_PASSWORD || '@Arjun2727';
    const searchBookTitle = process.env.BOOK_SEARCH_TERM || 'Learning JavaScript Design Patterns';
    
    try {
      console.log('\n========================================');
      console.log('Starting DemoQA Book Store Test');
      console.log('========================================\n');
      
      // Step 1: Navigate to DemoQA
      console.log('Step 1: Navigate to DemoQA');
      await bookStoreTest.navigateToDemoQA();
      
      // Step 2: Navigate to Book Store Application
      console.log('\nStep 2: Navigate to Book Store Application');
      await bookStoreTest.navigateToBookStoreApplication();
      
      // Step 3: Login with existing user
      console.log('\nStep 3: Login with user credentials');
      await bookStoreTest.loginUser(username, password);
      
      // Step 4: Validate successful login (username and logout button)
      console.log('\nStep 4: Validate successful login');
      await bookStoreTest.validateLoginSuccess(username);
      
      // Step 5: Click on Book Store button
      console.log('\nStep 5: Click on Book Store button');
      await bookStoreTest.clickBookStoreButton();
      
      // Step 6: Search for the specified book
      console.log('\nStep 6: Search for book');
      await bookStoreTest.searchBook(searchBookTitle);
      
      // Step 7: Validate search result and extract book details
      console.log('\nStep 7: Validate search result');
      const bookDetails = await bookStoreTest.validateSearchResult(searchBookTitle);
      
      // Step 8: Write book details (Title, Author, Publisher) to file
      console.log('\nStep 8: Print book details to file');
      await bookStoreTest.writeBookDetailsToFile(bookDetails);
      
      // Step 9: Logout
      console.log('\nStep 9: Click on logout');
      await bookStoreTest.logout();
      
      console.log('\n========================================');
      console.log('Done -  All test steps completed successfully!');
      console.log('========================================\n');
      
    } catch (error) {
      console.error('\n❌ Test failed:', error);
      throw error;
    }
  });
});
