# DemoQA Book Store Automation - JavaScript

A complete end-to-end test automation project for the DemoQA Book Store Application using Playwright with JavaScript.

---

##  About This Project

This is my test automation assignment where I automated the DemoQA Book Store application. The test automates a complete user journey from logging in to searching for a book and saving its details.

### What the Test Does:

1. Opens the DemoQA website
2. Navigates to Book Store Application
3. Logs in with user credentials
4. Validates successful login
5. Searches for "Learning JavaScript Design Patterns"
6. Extracts book details (Title, Author, Publisher)
7. Saves the details to a text file
8. Logs out

---

## 🛠️ Prerequisites

Before running this project, make sure you have:

- **Node.js** - Version 16 or higher ([Download here](https://nodejs.org/))
- **npm** - Comes with Node.js
- **A DemoQA account** - You need to manually register at https://demoqa.com/register

---

## 📦 Installation Steps

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- Playwright (testing framework)
- dotenv (for managing credentials)

### Step 2: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the browser binaries needed for testing.

### Step 3: Set Up Your Credentials

1. Open the `.env` file in the project root
2. Update with your DemoQA credentials:

```env
DEMOQA_USERNAME=your_username_here
DEMOQA_PASSWORD=your_password_here
```

⚠️ **Important:** Make sure you've already created an account at https://demoqa.com/register

---

## 🏗️ Project Structure

```
DemoQA-Assignment-JavaScript/
├── tests/
│   └── bookstore.spec.js       # Main test file with all test logic
├── test-results/
│   ├── book_details.txt        # Extracted book information (generated after test)
│   └── junit.xml               # Test results in JUnit format
├── playwright-report/
│   └── index.html              # HTML test report (open in browser)
├── .env                        # Your credentials (NOT committed to Git)
├── .env.example                # Template for credentials
├── package.json                # Project dependencies and scripts
├── playwright.config.js        # Playwright configuration
├── QUICK_START.js              # Quick reference guide
└── README.md                   # This file
```

---

## ▶️ Running the Tests

### Run Test (Headless Mode)
```bash
npm test
```
The browser runs in the background - you won't see it.

### Run Test (Headed Mode - See the Browser)
```bash
npm run test:headed
```
Watch the automation happen in real-time!

### Run with Debugging
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### View Test Report
```bash
npm run test:report
```
Opens the HTML report in your browser with screenshots and details.

---

## 📊 Test Output

### Console Output

When you run the test, you'll see step-by-step logs:

```
========================================
Starting DemoQA Book Store Test
========================================

Step 1: Navigate to DemoQA
✓ Navigated to https://demoqa.com

Step 2: Navigate to Book Store Application
✓ Navigated to Book Store Application

Step 3: Login with user credentials
✓ Navigated to login page
✓ Logged in with username: Keshav

Step 4: Validate successful login
✓ Login validation successful - username and logout button verified

Step 5: Click on Book Store button
✓ Navigated to Book Store page

Step 6: Search for book
✓ Searched for: "Learning JavaScript Design Patterns"

Step 7: Validate search result
✓ Search result validated - book found
  Title: Learning JavaScript Design Patterns
  Author: Addy Osmani
  Publisher: O'Reilly Media

Step 8: Print book details to file
✓ Book details written to file

Step 9: Click on logout
✓ Successfully logged out

========================================
✓ All test steps completed successfully!
========================================
```

### File Output

Check `test-results/book_details.txt` for the saved book information:

```
Book Details:
Title: Learning JavaScript Design Patterns
Author: Addy Osmani
Publisher: O'Reilly Media
Date: 2025-12-31T10:30:45.123Z
```

---

## ⚙️ Configuration

### Playwright Settings (playwright.config.js)

- **Browser:** Chromium (Chrome)
- **Headless:** false (you can see the browser)
- **Slow Motion:** 500ms (automation runs slowly for better visibility)
- **Timeout:** 60 seconds for each test
- **Screenshots:** Taken only when tests fail
- **Video:** Recorded only when tests fail

### Environment Variables (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `DEMOQA_USERNAME` | Your DemoQA username | (required) |
| `DEMOQA_PASSWORD` | Your DemoQA password | (required) |
| `BASE_URL` | DemoQA website URL | https://demoqa.com |
| `BOOK_SEARCH_TERM` | Book to search for | Learning JavaScript Design Patterns |
| `OUTPUT_FILE` | Where to save book details | test-results/book_details.txt |

---

## 🧪 Test Architecture

### Class-Based Design

I used a class `DemoQABookStoreTest` to organize all the test methods:

- `navigateToDemoQA()` - Opens the main page
- `navigateToBookStoreApplication()` - Goes to Book Store section
- `loginUser(username, password)` - Handles login process
- `validateLoginSuccess(username)` - Checks if login worked
- `clickBookStoreButton()` - Navigates to books page
- `searchBook(bookTitle)` - Searches for a specific book
- `validateSearchResult(expectedTitle)` - Validates and extracts book data
- `writeBookDetailsToFile(bookDetails)` - Saves data to file
- `logout()` - Logs out the user

This makes the code reusable and easy to maintain.

---

## 🐛 Troubleshooting

### Problem: Test fails at login

**Possible causes:**
- Wrong username/password in `.env` file
- Username is case-sensitive
- Account doesn't exist on DemoQA

**Solution:**
1. Verify credentials at https://demoqa.com/login
2. Make sure you created an account first
3. Check for typos in `.env` file

---

### Problem: "Element not found" errors

**Possible causes:**
- DemoQA website is slow
- Internet connection issues
- Website layout changed

**Solution:**
- Run in headed mode to see what's happening: `npm run test:headed`
- Check if DemoQA website is working in your browser
- Try increasing timeout in `playwright.config.js`

---

### Problem: Username from Windows instead of .env

**Why:** `USERNAME` is a Windows system variable

**Solution:** We use `DEMOQA_USERNAME` instead to avoid conflicts

---

### Problem: Test stuck on "waiting for load"

**Cause:** Slow-loading ads on DemoQA

**Solution:** Already handled - we wait for elements, not page load events

---

## 🔑 Key Learnings from This Project

1. **Environment Variables** - Used `.env` file to keep credentials safe
2. **Page Object Pattern** - Organized code into reusable methods
3. **Async/Await** - Handled asynchronous browser operations
4. **Playwright Selectors** - Used different strategies to find elements
5. **Error Handling** - Added waits and validations to make tests stable
6. **File Operations** - Saved extracted data to text files
7. **Best Practices** - Wait for elements, not URLs or load events

---

## 📚 Technologies Used

- **Playwright** - Modern browser automation framework
- **JavaScript (ES6+)** - Programming language
- **Node.js** - Runtime environment
- **dotenv** - Environment variable management
- **File System (fs)** - For writing book details to file

---

## 🚀 Why Direct URL Navigation?

Initially, I tried clicking through UI elements, but it was unreliable due to:
- Slow-loading page elements
- Ads blocking navigation
- Inconsistent page behavior

**Solution:** Navigate directly to URLs like `/books` and `/login` - much more stable!

---

## 📸 Screenshots and Videos

When a test fails:
- Screenshots are automatically saved in `test-results/`
- Videos are recorded in `test-results/`
- Check `playwright-report/` for visual details

---

## 🔒 Security Notes

- ✅ `.env` file is in `.gitignore` - credentials won't be committed
- ✅ Use `.env.example` to share with teammates (without real passwords)
- ⚠️ Never commit real passwords to Git

---

## 📝 Assignment Submission Checklist

- [x] Test automates all required steps
- [x] Username and logout button validation included
- [x] Book search and validation working
- [x] Book details saved to file
- [x] Logout functionality implemented
- [x] Code is clean and well-commented
- [x] README documentation complete
- [x] .env.example provided for credentials setup

---

## 🙋 Need Help?

If you run into issues:

1. Check the console output for error messages
2. Run in headed mode to see what's happening: `npm run test:headed`
3. Look at the screenshots in `test-results/`
4. Check the HTML report: `npm run test:report`

---

## 📌 Notes

- This project is for educational/assignment purposes
- DemoQA is a practice website for automation testing
- Make sure you have a stable internet connection
- Some elements on DemoQA load slowly - be patient!

---

**Created by:** [Your Name]  
**Date:** December 2025  
**Assignment:** DemoQA Book Store UI Automation  

---

### Happy Testing! 🎉
