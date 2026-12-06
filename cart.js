(() => {
  const products = window.BEAUTIES_PRODUCTS || [];
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });
  const couponKey = "beauties-shop-coupon";
  const wishlistKey = "beauties-shop-wishlist";
  const cartItems = document.querySelector("#cart-items");
  const savedItems = document.querySelector("#saved-items");
  const recommendationGrid = document.querySelector("#recommendation-grid");
  const toast = document.querySelector("#toast");
  let coupon = "";
  let wishlist = [];
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function getProduct(id) {
    return products.find((product) => product.id === id);
  }

  function readWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(wishlistKey) || "[]");
      return Array.isArray(saved) ? [...new Set(saved.filter((id) => getProduct(id)))] : [];
    } catch (error) {
      console.error("Beauties could not read saved products.", error);
      return [];
    }
  }

  function writeWishlist() {
    try {
      localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
      return true;
    } catch (error) {
      console.error("Beauties could not save your saved products.", error);
      showToast("Your browser couldn't save this update. Check your storage settings.");
      return false;
    }
  }

  function getImage(product, width = 500) {
    if (product.image.includes("/")) return product.image;
    const source = product.image.startsWith("photo-")
      ? `https://images.unsplash.com/${product.image}`
      : product.image;
    return `${source}${source.includes("?") ? "&" : "?"}auto=format&fit=crop&w=${width}&q=80`;
  }

  function getShipping(subtotal) {
    return subtotal === 0 || subtotal >= 499 ? 0 : 49;
  }

  function renderCartItem(product, quantity) {
    return `
      <article class="cart-item" data-product-id="${product.id}">
        <div class="cart-item-image"><img data-product-photo data-product-category="${product.category}" src="${getImage(product)}" alt="${product.name}" loading="lazy"></div>
        <div class="cart-item-main">
          <p class="item-category">${product.category}</p>
          <h3 class="item-name">${product.name}</h3>
          <p class="item-price">${currency.format(product.price)} <span>each</span></p>
          <div class="item-actions">
            <div class="quantity-control" role="group" aria-label="Quantity for ${product.name}">
              <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Decrease ${product.name} quantity" ${quantity === 1 ? "disabled" : ""}>−</button>
              <output aria-live="polite">${quantity}</output>
              <button type="button" data-action="increase" data-id="${product.id}" aria-label="Increase ${product.name} quantity" ${quantity >= 99 ? "disabled" : ""}>+</button>
            </div>
            <button class="text-action" type="button" data-action="save" data-id="${product.id}">Save for later</button>
          </div>
        </div>
        <div class="cart-item-end">
          <p class="item-subtotal">${currency.format(product.price * quantity)}</p>
          <button class="remove-item" type="button" data-action="remove" data-id="${product.id}" aria-label="Remove ${product.name} from bag">Remove</button>
        </div>
      </article>`;
  }

  function renderSavedItem(product) {
    return `
      <article class="saved-item" data-product-id="${product.id}">
        <img data-product-photo data-product-category="${product.category}" src="${getImage(product, 300)}" alt="${product.name}" loading="lazy">
        <div><h3>${product.name}</h3><p>${currency.format(product.price)}</p></div>
        <div class="saved-item-actions">
          <button class="button button-dark" type="button" data-action="move-to-cart" data-id="${product.id}">Move to bag</button>
          <button class="text-action" type="button" data-action="unsave" data-id="${product.id}">Remove</button>
        </div>
      </article>`;
  }

  function renderRecommendations() {
    const recommendations = [
      products.find((product) => product.category === "Face Wash"),
      products.find((product) => product.category === "Face Serum"),
      products.find((product) => product.category === "Moisturizer"),
      products.find((product) => product.category === "Sunscreen")
    ].filter(Boolean);
    recommendationGrid.innerHTML = recommendations.map((product) => `
      <article class="recommend-card">
        <div class="recommend-image"><img data-product-photo data-product-category="${product.category}" src="${getImage(product, 700)}" alt="${product.name}" loading="lazy"></div>
        <div class="recommend-info">
          <p>${product.category}</p><h3>${product.name}</h3>
          <div class="recommend-meta"><strong>${currency.format(product.price)}</strong><button type="button" data-action="add-recommendation" data-id="${product.id}">Add to bag +</button></div>
        </div>
      </article>`).join("");
  }

  function renderCart() {
    const cart = window.GlowRootCart.getCart();
    const entries = Object.entries(cart)
      .map(([id, quantity]) => ({ product: getProduct(id), quantity }))
      .filter(({ product }) => product);
    const count = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = entries.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const discount = coupon ? Math.round(subtotal * (coupon === "GLOW15" ? 0.15 : 0.1)) : 0;
    const shipping = getShipping(subtotal);
    const total = Math.max(0, subtotal - discount + shipping);
    const savedProducts = wishlist.map(getProduct).filter(Boolean);

    document.querySelector("#empty-state").hidden = entries.length > 0;
    document.querySelector("#cart-layout").hidden = entries.length === 0;
    cartItems.innerHTML = entries.map(({ product, quantity }) => renderCartItem(product, quantity)).join("");
    savedItems.innerHTML = savedProducts.map(renderSavedItem).join("");
    document.querySelector("#saved-products").hidden = savedProducts.length === 0;
    document.querySelector("#item-count-label").textContent = `(${count})`;
    document.querySelector("#subtotal").textContent = currency.format(subtotal);
    document.querySelector("#shipping").textContent = shipping ? currency.format(shipping) : "Free";
    document.querySelector("#shipping-note").textContent = subtotal === 0
      ? "Add products to see shipping details."
      : shipping
        ? `Add ${currency.format(499 - subtotal)} more for free shipping.`
        : "Your order qualifies for free shipping.";
    document.querySelector("#discount-line").hidden = discount === 0;
    document.querySelector("#discount-label").textContent = coupon ? `(${coupon})` : "";
    document.querySelector("#discount").textContent = `−${currency.format(discount)}`;
    document.querySelector("#grand-total").textContent = currency.format(total);
    document.querySelector("#checkout-button").setAttribute("aria-disabled", String(count === 0));
    document.querySelectorAll(".cart-count").forEach((badge) => badge.textContent = String(count));
    document.querySelector(".cart-link")?.setAttribute(
      "aria-label", `Shopping bag, ${count} ${count === 1 ? "item" : "items"}`
    );
  }

  function changeQuantity(id, amount) {
    const quantity = window.GlowRootCart.getCart()[id] || 0;
    if (!window.GlowRootCart.updateQuantity(id, quantity + amount)) {
      showToast("Quantity could not be updated. Check browser storage and try again.");
    }
  }

  function handleAction(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const { action, id } = button.dataset;
    if (action === "increase") changeQuantity(id, 1);
    if (action === "decrease") changeQuantity(id, -1);
    if (action === "remove") {
      if (window.GlowRootCart.removeFromCart(id)) showToast(`${getProduct(id).name} removed from your bag.`);
    }
    if (action === "save") {
      if (window.GlowRootCart.removeFromCart(id)) {
        wishlist = [...new Set([...wishlist, id])];
        if (writeWishlist()) showToast(`${getProduct(id).name} saved for later.`);
      }
    }
    if (action === "unsave") {
      wishlist = wishlist.filter((productId) => productId !== id);
      if (writeWishlist()) showToast("Removed from your saved products.");
      renderCart();
    }
    if (action === "move-to-cart" || action === "add-recommendation") {
      if (window.GlowRootCart.addToCart(id)) {
        if (action === "move-to-cart") {
          wishlist = wishlist.filter((productId) => productId !== id);
          writeWishlist();
        }
        showToast(`${getProduct(id).name} added to your bag.`);
      } else {
        showToast("Your bag could not be updated. Check browser storage and try again.");
      }
    }
  }

  document.querySelector("#coupon-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const code = document.querySelector("#coupon-code").value.trim().toUpperCase();
    const message = document.querySelector("#coupon-message");
    if (!["GLOW10", "BEAUTY10", "GLOW15"].includes(code)) {
      message.textContent = "That code doesn't look right. Try GLOW10.";
      message.classList.add("error");
      return;
    }
    if (!window.GlowRootCart.getCartCount()) {
      message.textContent = "Add something lovely to your bag before applying a code.";
      message.classList.add("error");
      return;
    }
    coupon = code;
    try {
      localStorage.setItem(couponKey, coupon);
    } catch (error) {
      console.error("Beauties could not save the coupon.", error);
      showToast("Your browser couldn't save the coupon.");
    }
    message.classList.remove("error");
    message.textContent = `${code} applied.`;
    renderCart();
  });

  cartItems.addEventListener("click", handleAction);
  savedItems.addEventListener("click", handleAction);
  recommendationGrid.addEventListener("click", handleAction);
  document.querySelector("#checkout-button").addEventListener("click", () => {
    if (!window.GlowRootCart.getCartCount()) {
      showToast("Your bag is empty — add a favourite to continue.");
      return;
    }
    window.location.href = "checkout.html";
  });
  window.addEventListener("beauties:cart-change", renderCart);
  window.addEventListener("storage", (event) => {
    if (event.key === "beauties-cart") renderCart();
    if (event.key === wishlistKey) {
      wishlist = readWishlist();
      renderCart();
    }
  });

  try {
    const storedCoupon = localStorage.getItem(couponKey);
    coupon = ["GLOW10", "BEAUTY10", "GLOW15"].includes(storedCoupon) ? storedCoupon : "";
  } catch (error) {
    console.error("Beauties could not read the saved coupon.", error);
  }
  wishlist = readWishlist();
  renderRecommendations();
  renderCart();
})();
