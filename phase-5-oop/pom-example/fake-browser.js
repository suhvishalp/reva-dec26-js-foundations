// =============================================================
// fake-browser.js: a simulated Playwright `page` for a tiny shop
// -------------------------------------------------------------
// Pages:   /            → login form
//          /inventory   → product list (after login)
//          /cart        → cart contents
// Users:   standard_user / secret_sauce  → OK
//          locked_out_user / secret_sauce → locked out error
// All actions are async and take a little time, like real Playwright.
// =============================================================

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const PRODUCTS = [
  { id: 'backpack', name: 'Sauce Labs Backpack', price: 29.99 },
  { id: 'bike-light', name: 'Sauce Labs Bike Light', price: 9.99 },
  { id: 'onesie', name: 'Sauce Labs Onesie', price: 7.99 },
  { id: 'fleece-jacket', name: 'Sauce Labs Fleece Jacket', price: 49.99 },
];

function createPage() {
  const state = { path: '', fields: {}, user: null, error: '', cart: [] };

  // Returns the element text/visibility for a selector on the current page
  function query(selector) {
    const onLogin = state.path === '/';
    const onInventory = state.path === '/inventory';
    const onCart = state.path === '/cart';

    if (selector === '#user-name' || selector === '#password' || selector === '#login-button') {
      return { visible: onLogin, text: state.fields[selector] ?? '' };
    }
    if (selector === '[data-test="error"]') return { visible: onLogin && !!state.error, text: state.error };
    if (selector === '.title') {
      return { visible: onInventory || onCart, text: onInventory ? 'Products' : onCart ? 'Your Cart' : '' };
    }
    if (selector === '.shopping_cart_link') return { visible: onInventory || onCart, text: '' };
    if (selector === '.shopping_cart_badge') {
      return { visible: (onInventory || onCart) && state.cart.length > 0, text: String(state.cart.length) };
    }
    if (selector === '.inventory_item_name') {
      return { visible: onInventory, texts: PRODUCTS.map((p) => p.name) };
    }
    if (selector === '.inventory_item_price') {
      return { visible: onInventory, texts: PRODUCTS.map((p) => `$${p.price}`) };
    }
    if (selector === '.cart_item_name') {
      return { visible: onCart, texts: state.cart.map((id) => PRODUCTS.find((p) => p.id === id).name) };
    }
    const addMatch = selector.match(/^\[data-test="add-to-cart-(.+)"\]$/);
    if (addMatch) return { visible: onInventory && PRODUCTS.some((p) => p.id === addMatch[1]), productId: addMatch[1] };
    const removeMatch = selector.match(/^\[data-test="remove-(.+)"\]$/);
    if (removeMatch) return { visible: (onInventory || onCart) && state.cart.includes(removeMatch[1]), productId: removeMatch[1] };
    return { visible: false, text: '' };
  }

  function requireVisible(action, selector) {
    const el = query(selector);
    if (!el.visible) {
      throw new Error(`${action}: Timeout waiting for locator('${selector}') to be visible (page: ${state.path || 'about:blank'})`);
    }
    return el;
  }

  const page = {
    async goto(path) {
      await sleep(30);
      if ((path === '/inventory' || path === '/cart') && !state.user) {
        state.path = '/';
        state.error = `Epic sadface: You can only access '${path}' when you are logged in.`;
        return;
      }
      state.path = path;
    },

    url() {
      return `https://shop.test${state.path}`;
    },

    async title() {
      await sleep(5);
      return 'Swag Labs';
    },

    locator(selector) {
      return {
        selector,
        async fill(value) {
          await sleep(10);
          requireVisible('locator.fill', selector);
          state.fields[selector] = value;
        },
        async click() {
          await sleep(10);
          const el = requireVisible('locator.click', selector);
          if (selector === '#login-button') {
            const user = state.fields['#user-name'] ?? '';
            const pass = state.fields['#password'] ?? '';
            if (!user) state.error = 'Epic sadface: Username is required';
            else if (!pass) state.error = 'Epic sadface: Password is required';
            else if (pass !== 'secret_sauce' || !['standard_user', 'locked_out_user'].includes(user)) {
              state.error = 'Epic sadface: Username and password do not match any user in this service';
            } else if (user === 'locked_out_user') state.error = 'Epic sadface: Sorry, this user has been locked out.';
            else {
              state.user = user;
              state.error = '';
              state.path = '/inventory';
            }
          } else if (selector === '.shopping_cart_link') {
            state.path = '/cart';
          } else if (selector.includes('add-to-cart-')) {
            if (!state.cart.includes(el.productId)) state.cart.push(el.productId);
          } else if (selector.includes('remove-')) {
            state.cart = state.cart.filter((id) => id !== el.productId);
          }
        },
        async textContent() {
          await sleep(5);
          return requireVisible('locator.textContent', selector).text;
        },
        async allTextContents() {
          await sleep(5);
          const el = query(selector);
          return el.visible ? el.texts ?? [el.text] : [];
        },
        async isVisible() {
          await sleep(5);
          return query(selector).visible;
        },
      };
    },
  };
  return page;
}

module.exports = { createPage, PRODUCTS };
