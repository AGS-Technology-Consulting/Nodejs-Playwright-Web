const BasePage = require('./Basepage');
const logger = require('../utils/logger');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.loginButton = 'button[type="submit"]';
    this.flashMessage = '#flash';
    this.logoutButton = 'a[href="/logout"]';
  }

  async enterUsername(username) {
    logger.info(`Entering username: ${username}`);
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    logger.info('Entering password: ********');
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton() {
    logger.info('Clicking login button');
    await this.click(this.loginButton);
  }

  async login(username, password) {
    logger.info(`Attempting login with username: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getFlashMessage() {
    const message = await this.getText(this.flashMessage);
    logger.info(`Flash message: ${message.trim()}`);
    return message;
  }

  async isLoginSuccessful() {
    const isSuccessful = await this.isVisible(this.logoutButton, 5000);
    logger.info(`Login successful: ${isSuccessful}`);
    return isSuccessful;
  }

  async isOnLoginPage() {
    const onLoginPage = await this.isVisible(this.loginButton, 5000);
    logger.debug(`On login page: ${onLoginPage}`);
    return onLoginPage;
  }
}

module.exports = LoginPage;
