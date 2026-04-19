# Playwright Test Repository

This repository contains tests for the Playwright framework. Playwright is a Node.js library for automating browsers, including Chrome, Firefox, and WebKit.


## Playwright Documentation

For more information, visit the [Playwright Documentation](https://playwright.dev/docs/intro/).


## Prerequisites

Before running the tests, make sure you have the following dependencies installed:

- Node.js (version 14 or higher)
- npm (Node Package Manager)

## Installation

To download the testing browsers, run the following command:

```
npx playwright install
```

This command will install the necessary browsers for running the tests.

## Add Login Credentials to .env File

Create a .env file in the root directory of the project and add the following variables:

```
LOGIN_EMAIL=your_email
LOGIN_PASSWORD=your_password
```

By default the env is set to QA, however if you want to change it to stagiing then use this in the .env file

```
STAGING='1'
```

## Running Tests

To run the tests in the terminal, use the following command:

```
npx playwright test
```

This will execute the tests and display the results in the terminal.

## Running Tests using UI

To run the tests using the UI, use the following command:

```
npx playwright test --ui
```

## Test Report

To generate a test report, use the following command:

```
npx playwright show-report
```

This will generate a report showing the results of the test execution.

## Testing in Browsers

To run the tests in browsers such as Chrome or Firefox, use the following command:

```
npx playwright test --headed
```

This will open a browser window and execute the tests in the selected browser.

## Testing in a Specific Browser

To run the tests in a specific browser, such as Chromium (Google Chrome), use the following command:

```
npx playwright test --headed --project=chromium
```

This command will run the tests in the Chromium browser.

Note: Make sure you have the respective browser installed on your machine before running the tests.