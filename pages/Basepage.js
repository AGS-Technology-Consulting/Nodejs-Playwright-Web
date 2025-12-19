const logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateTo(url) {
    logger.info(`Navigating to URL: ${url}`);
    await this.page.goto(url);
    logger.debug(`Successfully navigated to: ${url}`);
  }

  async click(selector) {
    logger.info(`Clicking element: ${selector}`);
    await this.page.click(selector);
    logger.debug(`Clicked element: ${selector}`);
  }

  async fill(selector, text) {
    logger.info(`Entering text into element: ${selector}`);
    await this.page.fill(selector, text);
    logger.debug(`Text entered into element: ${selector}`);
  }

  async getText(selector) {
    const text = await this.page.textContent(selector);
    logger.debug(`Got text '${text}' from element: ${selector}`);
    return text;
  }

  async isVisible(selector, timeout = 5000) {
    try {
      await this.page.waitForSelector(selector, { 
        state: 'visible', 
        timeout 
      });
      logger.debug(`Element is visible: ${selector}`);
      return true;
    } catch (error) {
      logger.debug(`Element is not visible: ${selector}`);
      return false;
    }
  }

  async waitForSelector(selector, timeout = 30000) {
    logger.debug(`Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
    logger.debug(`Element appeared: ${selector}`);
  }

  async getPageTitle() {
    const title = await this.page.title();
    logger.debug(`Page title: ${title}`);
    return title;
  }

  async takeScreenshot(name) {
    const screenshotPath = `screenshots/${name}-${Date.now()}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    logger.info(`Screenshot saved: ${screenshotPath}`);
    return screenshotPath;
  }
}

module.exports = BasePage;