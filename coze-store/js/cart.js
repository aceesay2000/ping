/* CO-ZE INC — cart state, backed by localStorage */

const CART_KEY = "coze_cart_v1";

const Cart = {
  read() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  write(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    Cart.updateBadges();
  },

  lineKey(productId, color, size) {
    return `${productId}__${color}__${size}`;
  },

  add(productId, color, size, qty = 1) {
    const items = Cart.read();
    const key = Cart.lineKey(productId, color, size);
    const existing = items.find((i) => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ key, productId, color, size, qty });
    }
    Cart.write(items);
  },

  updateQty(key, qty) {
    let items = Cart.read();
    if (qty <= 0) {
      items = items.filter((i) => i.key !== key);
    } else {
      const line = items.find((i) => i.key === key);
      if (line) line.qty = qty;
    }
    Cart.write(items);
  },

  remove(key) {
    const items = Cart.read().filter((i) => i.key !== key);
    Cart.write(items);
  },

  clear() {
    Cart.write([]);
  },

  count() {
    return Cart.read().reduce((sum, i) => sum + i.qty, 0);
  },

  lines() {
    return Cart.read()
      .map((i) => {
        const product = getProduct(i.productId);
        if (!product) return null;
        return { ...i, product };
      })
      .filter(Boolean);
  },

  subtotal() {
    return Cart.lines().reduce((sum, l) => sum + l.product.price * l.qty, 0);
  },

  updateBadges() {
    const count = Cart.count();
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = count;
      el.dataset.empty = count === 0 ? "true" : "false";
    });
  },
};

document.addEventListener("DOMContentLoaded", () => Cart.updateBadges());
