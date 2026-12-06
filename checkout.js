(() => {
  const form = document.getElementById("checkout-form");
  const status = document.getElementById("checkout-status");
  const submitButton = document.getElementById("checkout-submit");
  const layout = document.getElementById("checkout-layout");
  const success = document.getElementById("checkout-success");
  const products = window.BEAUTIES_PRODUCTS || [];
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });
  const couponKey = "beauties-shop-coupon";
  const couponDiscounts = { GLOW10: 10, BEAUTY10: 10, GLOW15: 15 };
  let coupon = "";

  function readCoupon() {
    try {
      const saved = localStorage.getItem(couponKey);
      return Object.hasOwn(couponDiscounts, saved) ? saved : "";
    } catch (error) {
      console.error("Beauties could not read the saved coupon.", error);
      status.textContent = "The saved coupon couldn't be loaded. Your order can still continue without it.";
      return "";
    }
  }

  function getEntries() {
    const cart = window.GlowRootCart.getCart();
    return Object.entries(cart)
      .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
      .filter(({ product }) => product);
  }

  function updateSummary() {
    const entries = getEntries();
    const subtotal = entries.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 499 ? 0 : 49;
    const discount = coupon ? Math.round(subtotal * couponDiscounts[coupon] / 100) : 0;
    document.getElementById("checkout-items").innerHTML = entries.map(({ product, quantity }) => `
      <div class="checkout-item">
        <span>${product.name}<small>Qty ${quantity} · ${currency.format(product.price)} each</small></span>
        <strong>${currency.format(product.price * quantity)}</strong>
      </div>`).join("");
    document.getElementById("checkout-subtotal").textContent = currency.format(subtotal);
    document.getElementById("checkout-discount-row").hidden = discount === 0;
    document.getElementById("checkout-discount-code").textContent = coupon ? `(${coupon})` : "";
    document.getElementById("checkout-discount").textContent = `−${currency.format(discount)}`;
    document.getElementById("checkout-shipping").textContent = shipping ? currency.format(shipping) : "Free";
    document.getElementById("checkout-total").textContent = currency.format(subtotal - discount + shipping);
    submitButton.disabled = entries.length === 0;
    if (!entries.length) status.textContent = "Your bag is empty. Add a product before checking out.";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!getEntries().length) {
      status.textContent = "Your bag is empty. Add a product before checking out.";
      return;
    }
    form.elements.name.setCustomValidity(form.elements.name.value.trim().length < 2 ? "Enter your name." : "");
    form.elements.address.setCustomValidity(form.elements.address.value.trim().length < 5 ? "Enter your delivery address." : "");
    if (!form.reportValidity()) return;

    const name = form.elements.name.value.trim();
    if (!window.GlowRootCart.clearCart()) {
      status.textContent = "Your order could not be completed because the bag could not be cleared. Check browser storage and try again.";
      return;
    }
    try {
      localStorage.removeItem(couponKey);
      coupon = "";
    } catch (error) {
      console.warn("Beauties couldn't clear the saved coupon after checkout.", error);
    }

    layout.hidden = true;
    document.getElementById("order-confirmation").textContent =
      `Thank you, ${name}. Order placed in this preview; no order was sent to a store.`;
    success.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("beauties:cart-change", updateSummary);
  coupon = readCoupon();
  updateSummary();
})();
