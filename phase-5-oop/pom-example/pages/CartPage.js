const { BasePage } = require('./BasePage');
const { HeaderComponent } = require('./HeaderComponent');

class CartPage extends BasePage {
  constructor(page) {
    super(page, '/cart');
    this.header = new HeaderComponent(page);
    this.itemNames = page.locator('.cart_item_name');
  }

  async getItemNames() {
    return this.itemNames.allTextContents();
  }

  async removeItem(productName) {
    const id = productName.replace('Sauce Labs ', '').toLowerCase().replaceAll(' ', '-');
    await this.page.locator(`[data-test="remove-${id}"]`).click();
  }
}

module.exports = { CartPage };
