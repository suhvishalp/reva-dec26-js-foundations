// BasePage: behaviour shared by every page (INHERITANCE parent)
class BasePage {
  /**
   * @param {object} page  the Playwright page (injected: dependency injection)
   * @param {string} path  this page's URL path
   */
  constructor(page, path) {
    this.page = page;
    this.path = path;
  }

  async open() {
    await this.page.goto(this.path);
  }

  currentUrl() {
    return this.page.url();
  }

  async getTitle() {
    return this.page.title();
  }
}

module.exports = { BasePage };
