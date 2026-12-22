// =============================================================
// Topic 57a: CommonJS module: EXPORTING
// (used by app.js in the same folder)
// =============================================================

const TAX_RATE = 0.08;                      // private: not exported

function calculateTax(amount) {
  return Number((amount * TAX_RATE).toFixed(2));
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

class Cart {
  constructor() {
    this.items = [];
  }
  add(name, price) {
    this.items.push({ name, price });
    return this;
  }
  total() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

// Export an object of everything you want to share
module.exports = { calculateTax, formatPrice, Cart };

// Alternative styles you'll see:
//   module.exports.calculateTax = calculateTax;
//   exports.formatPrice = formatPrice;
//   module.exports = Cart;   // export ONE thing
