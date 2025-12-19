module.exports = {
  // Base URL
  BASE_URL: 'https://the-internet.herokuapp.com/login',
  
  // Valid credentials
  VALID_USERNAME: 'tomsmith',
  VALID_PASSWORD: 'SuperSecretPassword!',
  
  // Timeouts (in milliseconds)
  DEFAULT_TIMEOUT: 30000,
  NAVIGATION_TIMEOUT: 30000,
  
  // Browser settings
  HEADLESS: false,
  SLOW_MO: 3000, // Slow down operations by ms
  
  // Screenshot settings
  SCREENSHOT_ON_FAILURE: true,
  SCREENSHOT_DIR: 'screenshots',
  
  // Video settings
  VIDEO_ON_FAILURE: true,
  
  // Logging
  LOG_LEVEL: 'info', // error, warn, info, debug
  LOG_FILE: 'logs/automation.log',
  CONSOLE_LOG: true,
};