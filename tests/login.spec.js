const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/Loginpage');
const config = require('../config/config');
const logger = require('../utils/logger');

test.describe('Login Functionality', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateTo(config.BASE_URL);
  });

  test('Successful login with valid credentials', async ({ page }) => {
    const testName = 'Successful login with valid credentials';
    logger.testStart(testName);

    await test.step('Enter valid username', async () => {
      await loginPage.enterUsername(config.VALID_USERNAME);
    });

    await test.step('Enter valid password', async () => {
      await loginPage.enterPassword(config.VALID_PASSWORD);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify login is successful', async () => {
      expect(await loginPage.isLoginSuccessful()).toBeTruthy();
    });

    await test.step('Verify success message', async () => {
      const flashMessage = await loginPage.getFlashMessage();
      expect(flashMessage).toContain('You logged into a secure area!');
    });

    logger.testEnd(testName, 'PASSED ✓');
  });

  test('Login fails with invalid username', async ({ page }) => {
    const testName = 'Login fails with invalid username';
    logger.testStart(testName);

    await test.step('Attempt login with invalid username', async () => {
      await loginPage.login('invaliduser', config.VALID_PASSWORD);
    });

    await test.step('Verify user remains on login page', async () => {
      expect(await loginPage.isOnLoginPage()).toBeTruthy();
    });

    await test.step('Verify error message', async () => {
      const flashMessage = await loginPage.getFlashMessage();
      expect(flashMessage).toContain('Your username is invalid!');
    });

    logger.testEnd(testName, 'PASSED ✓');
  });

  test('Login fails with invalid password', async ({ page }) => {
    const testName = 'Login fails with invalid password';
    logger.testStart(testName);

    await test.step('Attempt login with invalid password', async () => {
      await loginPage.login(config.VALID_USERNAME, 'wrongpassword');
    });

    await test.step('Verify user remains on login page', async () => {
      expect(await loginPage.isOnLoginPage()).toBeTruthy();
    });

    await test.step('Verify error message', async () => {
      const flashMessage = await loginPage.getFlashMessage();
      expect(flashMessage).toContain('Your password is invalid!');
    });

    logger.testEnd(testName, 'PASSED ✓');
  });

  test('Login fails with empty credentials', async ({ page }) => {
    const testName = 'Login fails with empty credentials';
    logger.testStart(testName);

    await test.step('Attempt login with empty credentials', async () => {
      await loginPage.login('', '');
    });

    await test.step('Verify user remains on login page', async () => {
      expect(await loginPage.isOnLoginPage()).toBeTruthy();
    });

    logger.testEnd(testName, 'PASSED ✓');
  });
});