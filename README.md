# QA Automation Test Assignment – DemoQA Practice Form

## Objective
This project demonstrates a maintainable and scalable UI automation framework using Playwright and JavaScript.  
It covers positive and negative scenarios for the DemoQA Practice Form, focusing on clean design, stable locators, and reliable synchronization.

## Tech Stack
- JavaScript
- Playwright Test
- Page Object Model (POM)
- HTML Report (with trace, screenshot, and video on failure)

## Target URL
https://demoqa.com/automation-practice-form

---

## Project Structure

pages/        → Page Objects (locators & reusable actions) <br>
tests/        → Test specifications <br>
test-data/    → Test data (valid & invalid users) <br>
playwright.config.js

---

## Test Scenarios
- **TC01 (Happy Path)**  
  Submit the form successfully using valid data (Male & Female – data-driven).
- **TC02 (Negative)**  
  Submit the form with missing mobile number → validation should block submission.
- **TC03 (Negative)**  
  Submit the form with invalid mobile number (< 10 digits) → validation should block submission.

---

## Locator Strategy
- **Stable attributes first**:  
  Inputs and button are located using unique IDs (`#firstName`, `#lastName`, `#userNumber`, `#submit`) for reliability.
- **Radio buttons (Gender)**:  
  The actual radio inputs are hidden, so the visible `<label>` elements are used.  
  Exact text matching with regular expressions is applied to avoid partial matches (e.g., `"Male"` matching `"Female"`).
- **Avoid fragile selectors**:  
  No long CSS paths or index-based selectors are used to keep tests maintainable.

---

## Wait & Synchronization Strategy
- **Navigation**:  
  Page navigation uses `waitUntil: "domcontentloaded"` with an extended timeout to handle DemoQA’s dynamic loading.
- **Auto-wait**:  
  Playwright’s built-in auto-wait is leveraged for actions like `fill()` and `click()`.
- **Explicit checks**:  
  Critical actions (e.g., Submit button click) are guarded with `toBeVisible()` and `scrollIntoViewIfNeeded()` to reduce flakiness.
- **Validation handling**:  
  Negative scenarios use native HTML5 validation (`checkValidity()`) instead of asserting UI error text, making tests more robust.

---

## Reporting
- HTML report is generated after execution.
- On failure, Playwright automatically captures:
  - Screenshot
  - Video
  - Trace (on first retry)
  
This helps with faster debugging and analysis.

---

## How to Run
### Install dependencies
```bash
npm install
npx playwright install
```

### Run all tests
```bash
npx playwright test
```
### View HTML report
```bash
npx playwright show-report
```