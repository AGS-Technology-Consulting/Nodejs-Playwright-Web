# Node.js Playwright Automation Framework

A robust Node.js automation testing framework using Playwright with Page Object Model (POM) design pattern, Allure reporting, and comprehensive logging.

## 🚀 Features

- **Playwright** - Modern web automation framework
- **Page Object Model (POM)** - Maintainable and reusable code structure
- **Allure Reports** - Beautiful, interactive test execution reports
- **Screenshots on Failure** - Automatic screenshot capture for failed tests
- **Video Recording** - Record videos for failed tests
- **Comprehensive Logging** - Detailed logs with Winston
- **CI/CD Ready** - GitHub Actions and Jenkins support
- **Multi-browser Testing** - Chrome, Firefox, Safari
- **Parallel Execution** - Run tests in parallel
- **Mobile Viewports** - Test responsive designs

## 📁 Project Structure

```
nodejs-playwright-automation/
├── pages/
│   ├── BasePage.js           # Base page with common methods
│   └── LoginPage.js           # Login page object
├── tests/
│   └── login.spec.js          # Login test cases
├── config/
│   └── config.js              # Configuration settings
├── utils/
│   └── logger.js              # Logging utility
├── screenshots/               # Failure screenshots
├── logs/                      # Execution logs
├── test-results/              # Test results (JSON, XML)
├── playwright-report/         # HTML reports
├── allure-results/            # Allure test results
├── package.json
├── playwright.config.js       # Playwright configuration
├── Jenkinsfile
└── README.md
```

## 📦 Installation

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn

### Install Dependencies

```bash
# Clone repository
git clone <your-repo-url>
cd nodejs-playwright-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## ⚙️ Configuration

Edit `config/config.js` to customize:

```javascript
module.exports = {
  BASE_URL: 'https://the-internet.herokuapp.com/login',
  VALID_USERNAME: 'tomsmith',
  VALID_PASSWORD: 'SuperSecretPassword!',
  HEADLESS: false,
  SCREENSHOT_ON_FAILURE: true,
  LOG_LEVEL: 'info',
};
```

## ▶️ Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Run all browsers
```bash
npm run test:all
```

### Run specific test file
```bash
npx playwright test tests/login.spec.js
```

### Run specific test
```bash
npx playwright test tests/login.spec.js -g "Successful login"
```

## 📊 Reports

### HTML Report (Playwright native)
```bash
npm run report
```

### Allure Report
```bash
# Generate and open report
npm run allure:serve

# Or generate and manually open
npm run allure:generate
npm run allure:open
```

## 📸 Screenshots & Videos

- Screenshots are automatically captured on test failures
- Videos are recorded for failed tests
- Location: `screenshots/` and `test-results/`

## 📝 Logging

Logs are generated in two formats:
1. **Console Output** - Real-time logs during execution
2. **File Logging** - Detailed logs in `logs/automation.log`

Log levels: error, warn, info, debug

## 🧪 Test Cases

| Test Case | Description | Expected Result |
|-----------|-------------|-----------------|
| Successful login with valid credentials | Login with correct username and password | PASS ✅ |
| Login fails with invalid username | Login with incorrect username | PASS ✅ |
| Login fails with invalid password | Login with incorrect password | PASS ✅ |
| Login fails with empty credentials | Login with no credentials | PASS ✅ |

## 🔄 CI/CD Integration

### GitHub Actions
The framework includes GitHub Actions workflow:
- Runs on push/PR
- Tests on Ubuntu
- Generates Allure reports
- Archives artifacts

### Jenkins
Jenkinsfile included with:
- Multi-browser support
- Allure report publishing
- Artifact archiving

## 🧪 Writing New Tests

### 1. Create a new page object

```javascript
// pages/HomePage.js
const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchButton = '#search';
  }

  async clickSearch() {
    await this.click(this.searchButton);
  }
}

module.exports = HomePage;
```

### 2. Create a new test file

```javascript
// tests/home.spec.js
const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

test.describe('Home Page', () => {
  test('should click search button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateTo('/');
    await homePage.clickSearch();
  });
});
```

## 📚 Best Practices

1. **Use Page Object Model** - Keep selectors and actions in page objects
2. **Use test.step()** - Organize test steps for better Allure reports
3. **Proper Logging** - Log important actions and verifications
4. **Explicit Waits** - Use waitForSelector for dynamic elements
5. **Descriptive Test Names** - Use clear, descriptive test names
6. **Independent Tests** - Each test should be independent
7. **Clean Selectors** - Use data-testid attributes when possible

## 🐛 Troubleshooting

### Browsers not installed
```bash
npx playwright install
```

### Tests failing randomly
- Check network connectivity
- Increase timeouts in config
- Run tests in headed mode to debug

### Allure reports not generating
```bash
npm install -g allure-commandline
```

## 📄 License

MIT License

---

**Happy Testing! 🎉**