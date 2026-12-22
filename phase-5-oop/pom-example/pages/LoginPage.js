const { BasePage } = require('./BasePage');

// LoginPage extends BasePage (INHERITANCE)
class LoginPage extends BasePage {
  constructor(page) {
    super(page, '/');                                  // call the parent constructor first
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }
}

module.exports = { LoginPage };
