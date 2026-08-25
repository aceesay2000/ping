/* CO-ZE INC — product detail page logic */

(function () {
  const params = new URLSearchParams(location.search);
  const product = getProduct(params.get("id")) || PRODUCTS[0];

  const state = {
    color: product.colors[0].name,
    size: null,
    qty: 1,
    image: productPrimaryImage(product),
  };

  document.title = `${product.name} — CO-ZE Inc.`;
  document.getElementById("page-title").textContent = `${product.name} — CO-ZE Inc.`;
  document.getElementById("crumb-name").textContent = product.name;

  const root = document.getElementById("pdp-root");

  function starString(rating) {
    const full = Math.round(rating);
    return "★★★★★☆☆☆☆☆".slice(5 - full, 10 - full);
  }

  function render() {
    root.innerHTML = `
      <div class="pdp-gallery">
        <div class="pdp-main"><img id="main-img" src="${state.image}" alt="${product.name} — ${state.color}"></div>
        <div class="pdp-thumbs">
          ${product.images.map((img, i) => `
            <button class="thumb-btn ${img === state.image ? "active" : ""}" data-img="${img}">
              <img src="${img}" alt="${product.name} view ${i + 1}">
            </button>`).join("")}
        </div>
      </div>
      <div class="pdp-info">
        ${product.badge ? `<span class="badge ${product.badge === "New" ? "badge-new" : product.badge === "Bestseller" ? "badge-best" : ""}" style="position:static;display:inline-flex;margin-bottom:12px;">${product.badge}</span>` : ""}
        <h1>${product.name}</h1>
        <div class="pdp-rating">
          <span class="stars">${starString(product.rating)}</span>
          <span>${product.rating} (${product.reviews} reviews)</span>
        </div>
        <div class="pdp-price">
          <span>${formatPrice(product.price)}</span>
          ${product.compareAt ? `<span class="price-strike">${formatPrice(product.compareAt)}</span>` : ""}
        </div>
        <p class="pdp-desc">${product.description}</p>

        <div class="option-block">
          <div class="label-row"><span>Color</span><span class="selected">${state.color}</span></div>
          <div class="color-options">
            ${product.colors.map(c => `
              <button class="color-dot ${c.name === state.color ? "active" : ""}" style="background:${c.swatch}" data-color="${c.name}" title="${c.name}" aria-label="${c.name}"></button>
            `).join("")}
          </div>
        </div>

        <div class="option-block">
          <div class="label-row"><span>Size</span><a href="#size-guide" class="size-guide-link">Size guide</a></div>
          <div class="size-options">
            ${product.sizes.map(s => `<button class="size-btn ${s === state.size ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}
          </div>
        </div>

        <div class="qty-add-row">
          <div class="qty-stepper">
            <button id="qty-dec" type="button">−</button>
            <span id="qty-val">${state.qty}</span>
            <button id="qty-inc" type="button">+</button>
          </div>
          <button class="btn btn-primary" id="add-btn">Add to Bag — ${formatPrice(product.price * state.qty)}</button>
        </div>
        <p id="size-warn" style="color:#b3412c;font-size:12.5px;margin-top:8px;display:none;">Please select a size.</p>

        <div class="pdp-perks">
          <div class="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l6 6L21 6"/></svg> Free shipping on orders over $150</div>
          <div class="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l6 6L21 6"/></svg> 30-day easy returns, no questions asked</div>
          <div class="perk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l6 6L21 6"/></svg> Secure checkout, all major cards accepted</div>
        </div>

        <div class="accordion" id="size-guide">
          <div class="accordion-item open">
            <button type="button">Details</button>
            <div class="accordion-panel"><div class="inner"><ul style="padding-left:18px;margin:0;">${product.details.map(d => `<li>${d}</li>`).join("")}</ul></div></div>
          </div>
          <div class="accordion-item">
            <button type="button">Fit &amp; sizing</button>
            <div class="accordion-panel"><div class="inner">${product.fit}</div></div>
          </div>
          <div class="accordion-item">
            <button type="button">Care</button>
            <div class="accordion-panel"><div class="inner">${product.care}</div></div>
          </div>
          <div class="accordion-item">
            <button type="button">Shipping &amp; returns</button>
            <div class="accordion-panel"><div class="inner">Orders ship within 1–2 business days. Free standard shipping on orders over $150, flat $6 under. Free returns within 30 days of delivery for unworn items with tags attached.</div></div>
          </div>
        </div>
      </div>
    `;
    bindEvents();
    syncAccordion();
  }

  function bindEvents() {
    root.querySelectorAll(".thumb-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.image = btn.dataset.img;
        root.querySelector("#main-img").src = state.image;
        root.querySelectorAll(".thumb-btn").forEach(b => b.classList.toggle("active", b === btn));
      });
    });

    root.querySelectorAll(".color-dot").forEach(btn => {
      btn.addEventListener("click", () => {
        state.color = btn.dataset.color;
        const colorObj = product.colors.find(c => c.name === state.color);
        if (colorObj && colorObj.image) {
          state.image = colorObj.image;
          root.querySelector("#main-img").src = state.image;
        }
        render();
      });
    });

    root.querySelectorAll(".size-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.size = btn.dataset.size;
        root.querySelectorAll(".size-btn").forEach(b => b.classList.toggle("active", b === btn));
        document.getElementById("size-warn").style.display = "none";
      });
    });

    document.getElementById("qty-dec").addEventListener("click", () => {
      state.qty = Math.max(1, state.qty - 1);
      updateQtyUI();
    });
    document.getElementById("qty-inc").addEventListener("click", () => {
      state.qty = Math.min(9, state.qty + 1);
      updateQtyUI();
    });

    document.getElementById("add-btn").addEventListener("click", addToCart);

    root.querySelectorAll(".accordion-item > button").forEach(btn => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
  }

  function updateQtyUI() {
    document.getElementById("qty-val").textContent = state.qty;
    document.getElementById("add-btn").textContent = `Add to Bag — ${formatPrice(product.price * state.qty)}`;
    updateStickyBar();
  }

  function addToCart() {
    if (!state.size) {
      document.getElementById("size-warn").style.display = "block";
      document.querySelector(".size-options").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    Cart.add(product.id, state.color, state.size, state.qty);
    showToast(`${product.name} (${state.color}, ${state.size}) added to cart`);
  }

  function syncAccordion() {
    // Details panel starts open; others closed, handled via CSS max-height.
  }

  render();

  // Sticky add-to-cart bar
  const sticky = document.getElementById("sticky-atc");
  document.getElementById("sticky-img").src = productPrimaryImage(product);
  document.getElementById("sticky-name").textContent = product.name;
  document.getElementById("sticky-price").textContent = formatPrice(product.price);
  document.getElementById("sticky-add").addEventListener("click", addToCart);

  function updateStickyBar() {
    document.getElementById("sticky-price").textContent = formatPrice(product.price * state.qty);
  }

  window.addEventListener("scroll", () => {
    const addRow = root.querySelector(".qty-add-row");
    if (!addRow) return;
    const rect = addRow.getBoundingClientRect();
    sticky.classList.toggle("show", rect.bottom < 0);
  });

  // Related products
  const relatedGrid = document.getElementById("related-grid");
  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
  relatedGrid.innerHTML = related.map(p => `
    <a class="product-card" href="product.html?id=${p.id}">
      <div class="thumb">
        ${p.badge ? `<span class="badge ${p.badge === "New" ? "badge-new" : p.badge === "Bestseller" ? "badge-best" : ""}">${p.badge}</span>` : ""}
        <img src="${productPrimaryImage(p)}" alt="${p.name}" loading="lazy">
      </div>
      <div class="info">
        <div class="cat">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="price-row"><span>${formatPrice(p.price)}</span></div>
      </div>
    </a>`).join("");
})();
