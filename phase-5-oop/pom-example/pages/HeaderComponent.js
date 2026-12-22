// HeaderComponent: a reusable piece of UI shared by several pages (COMPOSITION)
class HeaderComponent {
  constructor(page) {
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getCartCount() {
    if (!(await this.cartBadge.isVisible())) return 0;   // no badge = empty cart
    return Number(await this.cartBadge.textContent());
  }
}

module.exports = { HeaderComponent };
