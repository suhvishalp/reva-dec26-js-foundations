const { BasePage } = require('./BasePage');
const { HeaderComponent } = require('./HeaderComponent');

// InventoryPage IS A BasePage (inheritance) and HAS A header (composition)
class InventoryPage extends BasePage {
  constructor(page) {
    super(page, '/inventory');
    this.header = new HeaderComponent(page);
    this.title = page.locator('.title');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
  }

  // Converts "Sauce Labs Bike Light" → "bike-light" to build the data-test id
  static toProductId(productName) {
    return productName.replace('Sauce Labs ', '').toLowerCase().replaceAll(' ', '-');
  }

  async addToCart(productName) {
    const id = InventoryPage.toProductId(productName);
    await this.page.locator(`[data-test="add-to-cart-${id}"]`).click();
  }

  async addProductsToCart(productNames) {
    for (const name of productNames) {          // sequential: one click at a time
      await this.addToCart(name);
    }
  }

  async getTitleText() {
    return this.title.textContent();
  }

  async getProductNames() {
    return this.productNames.allTextContents();
  }

  async getPrices() {
    const texts = await this.productPrices.allTextContents();
    return texts.map((t) => parseFloat(t.replace('$', '')));
  }
}

module.exports = { InventoryPage };
