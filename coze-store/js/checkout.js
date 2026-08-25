/* CO-ZE INC — checkout page logic */

(function () {
  const lines = Cart.lines();

  if (lines.length === 0) {
    location.href = "cart.html";
    return;
  }

  const subtotal = Cart.subtotal();
  const freeShip = subtotal >= 150;
  let shippingCost = freeShip ? 0 : 6;

  document.getElementById("ship-standard-price").textContent = freeShip ? "Free" : formatPrice(6);

  const miniLines = document.getElementById("mini-lines");
  miniLines.innerHTML = lines.map(l => `
    <div class="mini-line">
      <div class="wrap">
        <img src="${productPrimaryImage(l.product)}" alt="${l.product.name}">
        <span class="qty-badge">${l.qty}</span>
      </div>
      <div>
        <div class="name">${l.product.name}</div>
        <div class="meta">${l.color} · ${l.size}</div>
      </div>
      <div class="p">${formatPrice(l.product.price * l.qty)}</div>
    </div>
  `).join("");

  function renderTotals() {
    const total = subtotal + shippingCost;
    document.getElementById("co-subtotal").textContent = formatPrice(subtotal);
    document.getElementById("co-shipping").textContent = shippingCost === 0 ? "Free" : formatPrice(shippingCost);
    document.getElementById("co-total").textContent = formatPrice(total);
    document.getElementById("pay-total").textContent = formatPrice(total);
  }
  renderTotals();

  document.querySelectorAll(".ship-method").forEach(el => {
    el.addEventListener("click", () => {
      document.querySelectorAll(".ship-method").forEach(x => x.classList.remove("active"));
      el.classList.add("active");
      el.querySelector('input[type=radio]').checked = true;
      shippingCost = el.querySelector("b:last-child").textContent.trim() === "Free" ? 0 : 16;
      renderTotals();
    });
  });

  // Input formatting
  const cardInput = document.getElementById("card");
  cardInput.addEventListener("input", () => {
    let v = cardInput.value.replace(/\D/g, "").slice(0, 16);
    cardInput.value = v.replace(/(.{4})/g, "$1 ").trim();
  });

  const expInput = document.getElementById("exp");
  expInput.addEventListener("input", () => {
    let v = expInput.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + " / " + v.slice(2);
    expInput.value = v;
  });

  const cvcInput = document.getElementById("cvc");
  cvcInput.addEventListener("input", () => {
    cvcInput.value = cvcInput.value.replace(/\D/g, "").slice(0, 4);
  });

  const phoneInput = document.getElementById("phone");
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^\d()+\-.\s]/g, "");
  });

  const zipInput = document.getElementById("zip");
  zipInput.addEventListener("input", () => {
    zipInput.value = zipInput.value.replace(/[^\dA-Za-z\- ]/g, "");
  });

  // Validation
  const validators = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    first: (v) => v.trim().length > 0,
    last: (v) => v.trim().length > 0,
    address: (v) => v.trim().length > 2,
    city: (v) => v.trim().length > 0,
    state: (v) => v.trim().length > 0,
    zip: (v) => v.trim().length >= 3,
    phone: (v) => v.replace(/\D/g, "").length >= 7,
    card: (v) => v.replace(/\s/g, "").length >= 15,
    exp: (v) => /^\d{2}\s\/\s\d{2}$/.test(v.trim()),
    cvc: (v) => v.trim().length >= 3,
    nameoncard: (v) => v.trim().length > 0,
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const field = document.getElementById("f-" + id);
    const ok = validators[id](input.value);
    field.classList.toggle("invalid", !ok);
    return ok;
  }

  Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
  });

  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = Object.keys(validators).map(validateField).every(Boolean);
    if (!allValid) {
      const firstInvalid = document.querySelector(".field.invalid");
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const submitBtn = document.getElementById("place-order");
    submitBtn.disabled = true;
    submitBtn.textContent = "Processing…";

    const order = {
      id: "COZE-" + Math.floor(100000 + Math.random() * 900000),
      email: document.getElementById("email").value,
      name: document.getElementById("first").value + " " + document.getElementById("last").value,
      address: document.getElementById("address").value,
      city: document.getElementById("city").value,
      state: document.getElementById("state").value,
      zip: document.getElementById("zip").value,
      lines: lines.map(l => ({
        name: l.product.name, color: l.color, size: l.size, qty: l.qty,
        price: l.product.price, image: productPrimaryImage(l.product),
      })),
      subtotal, shipping: shippingCost, total: subtotal + shippingCost,
      date: new Date().toISOString(),
    };

    setTimeout(() => {
      localStorage.setItem("coze_last_order", JSON.stringify(order));
      Cart.clear();
      location.href = "order-confirmation.html";
    }, 900);
  });

  document.querySelectorAll(".pay-apple, .pay-shop").forEach(btn => {
    btn.addEventListener("click", () => {
      showToast("Express checkout is a demo — please use the form below.");
    });
  });
})();
