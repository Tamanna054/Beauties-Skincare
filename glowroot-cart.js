(() => {
  const products = window.BEAUTIES_PRODUCTS || [];
  const cartItems = document.querySelector("#cart-items");
  const cartEmpty = document.querySelector("#cart-empty");
  const cartContent = document.querySelector("#cart-content");
  const toast = document.querySelector("#toast");
  const checkoutLink = document.querySelector(".checkout-button");
  const couponKey = "beauties-shop-coupon";
  const couponDiscounts = { GLOW10: 10, BEAUTY10: 10, GLOW15: 15 };
  let toastTimer;
  let coupon = "";

  function formatPrice(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function readCoupon() {
    try {
      const saved = localStorage.getItem(couponKey);
      return Object.hasOwn(couponDiscounts, saved) ? saved : "";
    } catch (error) {
      console.warn("Beauties could not read the saved coupon.", error);
      return "";
    }
  }

  function saveCoupon(value) {
    try {
      if (value) localStorage.setItem(couponKey, value);
      else localStorage.removeItem(couponKey);
      coupon = value;
      return true;
    } catch (error) {
      console.error("Beauties could not save the coupon.", error);
      showToast("Your coupon couldn't be saved. Check your browser storage settings.");
      return false;
    }
  }

  function getProductImage(product) {
    if (product.image.startsWith("assets/")) {
      return `${window.location.pathname.includes("/glowroot/") ? "js/" : "glowroot/js/"}${product.image}`;
    }
    if (product.image.includes("/")) return product.image;
    const source = product.image.startsWith("photo-")
      ? `https://images.unsplash.com/${product.image}`
      : product.image;
    return `${source}${source.includes("?") ? "&" : "?"}auto=format&fit=crop&w=320&q=75`;
  }

  function renderCart() {
    const cart = window.GlowRootCart.getCart();
    const entries = Object.entries(cart)
      .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
      .filter(({ product }) => product);
    const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = entries.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 499 ? 0 : 49;
    const discount = coupon ? Math.round(subtotal * couponDiscounts[coupon] / 100) : 0;

    cartEmpty.hidden = entries.length > 0;
    cartContent.hidden = entries.length === 0;
    document.querySelector("#item-count").textContent = `(${itemCount})`;
    cartItems.innerHTML = entries.map(({ product, quantity }) => `
      <article class="cart-row">
        <div class="cart-row-image"><img data-product-photo data-product-category="${escapeHTML(product.category)}" src="${escapeHTML(getProductImage(product))}" alt="${escapeHTML(product.name)}" loading="lazy"></div>
        <div class="cart-row-info">
          <p class="cart-category">${escapeHTML(product.category)}</p><h3>${escapeHTML(product.name)}</h3>
          <p>${formatPrice(product.price)} each</p>
          <div class="cart-row-controls">
            <div class="quantity-control" role="group" aria-label="Quantity of ${escapeHTML(product.name)}">
              <button type="button" data-quantity-id="${escapeHTML(product.id)}" data-change="-1" aria-label="Decrease ${escapeHTML(product.name)} quantity" ${quantity === 1 ? "disabled" : ""}>−</button>
              <span aria-live="polite">${quantity}</span>
              <button type="button" data-quantity-id="${escapeHTML(product.id)}" data-change="1" aria-label="Increase ${escapeHTML(product.name)} quantity" ${quantity >= 99 ? "disabled" : ""}>+</button>
            </div>
            <button class="cart-remove" type="button" data-remove-id="${escapeHTML(product.id)}" aria-label="Remove ${escapeHTML(product.name)} from your bag">Remove</button>
          </div>
        </div>
        <div class="cart-row-subtotal"><strong>${formatPrice(product.price * quantity)}</strong><span>Item total</span></div>
      </article>`).join("");

    document.querySelectorAll(".gr-cart-count, #cart-count, .cart-count, .counter").forEach((badge) => {
      badge.textContent = String(itemCount);
    });
    document.querySelector(".cart-page-badge")?.setAttribute(
      "aria-label", `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`
    );
    document.querySelector("#subtotal").textContent = formatPrice(subtotal);
    document.querySelector("#shipping").textContent = shipping ? formatPrice(shipping) : "Free";
    document.querySelector("#cart-discount-row").hidden = discount === 0;
    document.querySelector("#cart-discount-code").textContent = coupon ? `(${coupon})` : "";
    document.querySelector("#cart-discount").textContent = `−${formatPrice(discount)}`;
    document.querySelector("#grand-total").textContent = formatPrice(subtotal - discount + shipping);
    document.querySelector("#cart-coupon-code").value = coupon;
    document.querySelector("#remove-coupon").hidden = !coupon;
    document.querySelector("#cart-coupon-message").textContent = coupon ? `${coupon} applied.` : "";
    const remaining = Math.max(0, 499 - subtotal);
    document.querySelector("#shipping-note").textContent = subtotal === 0
      ? "Add products to see shipping details."
      : remaining
        ? `Add ${formatPrice(remaining)} more to get free shipping.`
        : "Your order qualifies for free shipping.";
    checkoutLink?.setAttribute("aria-disabled", String(entries.length === 0));
    if (checkoutLink) checkoutLink.tabIndex = entries.length === 0 ? -1 : 0;
  }

  document.querySelector("#cart-coupon-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const code = document.querySelector("#cart-coupon-code").value.trim().toUpperCase();
    const message = document.querySelector("#cart-coupon-message");
    if (!Object.hasOwn(couponDiscounts, code)) {
      message.textContent = "That code isn't valid. Try GLOW10.";
      message.classList.add("is-error");
      return;
    }
    if (!window.GlowRootCart.getCartCount()) {
      message.textContent = "Add a product to your bag before applying a code.";
      message.classList.add("is-error");
      return;
    }
    if (!saveCoupon(code)) return;
    message.classList.remove("is-error");
    message.textContent = `${code} applied.`;
    renderCart();
  });

  document.querySelector("#remove-coupon").addEventListener("click", () => {
    if (!saveCoupon("")) return;
    document.querySelector("#cart-coupon-message").classList.remove("is-error");
    renderCart();
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  cartItems.addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-quantity-id]");
    const removeButton = event.target.closest("[data-remove-id]");
    if (quantityButton) {
      const { quantityId, change } = quantityButton.dataset;
      const quantity = window.GlowRootCart.getCart()[quantityId] || 0;
      if (!window.GlowRootCart.updateQuantity(quantityId, quantity + Number(change))) {
        showToast("Quantity could not be updated. Check browser storage and try again.");
      }
    } else if (removeButton) {
      if (window.GlowRootCart.removeFromCart(removeButton.dataset.removeId)) {
        showToast("Product removed from your bag.");
      }
    }
  });

  document.querySelector("#clear-cart").addEventListener("click", () => {
    if (window.GlowRootCart.clearCart()) showToast("Your bag has been cleared.");
    else showToast("Your bag could not be updated. Check browser storage settings.");
  });

  checkoutLink?.addEventListener("click", (event) => {
    if (!window.GlowRootCart.getCartCount()) {
      event.preventDefault();
      showToast("Add a product to your bag before checking out.");
    }
  });

  window.addEventListener("beauties:cart-change", renderCart);
  window.addEventListener("storage", (event) => {
    if (event.key === "beauties-cart") renderCart();
    if (event.key === couponKey) {
      coupon = readCoupon();
      renderCart();
    }
  });
  coupon = readCoupon();
  renderCart();
})();
