# Beauties Skincare

Beauties is a static skincare website built with HTML, CSS, and vanilla JavaScript. No server, database, build step, or package installation is required.

## Open the website

Open `index.html` directly in a browser. The product catalog is in `products.js`; the shopping bag is saved in browser local storage. Checkout is a local preview and does not transmit or save customer or order details to a store.

Shared design tokens and navigation styles are in `base.css`, and the storefront photos are stored locally in `assets/images/`.

## Pages

- `index.html` — home
- `products.html` — product catalog with category, skin type, price, rating, search, and sort filters
- `product.html?id=<product-id>` — product details, image gallery, usage notes, ratings, and related products
- `glowroot-cart.html` — shopping bag
- `checkout.html` — validated local checkout preview; the bag accepts `GLOW10`, `BEAUTY10`, and `GLOW15`
- `quiz.html`, `routine.html`, `tips.html`, and `contact.html` — skincare guides and contact

The `glowroot/` directory contains a second, self-contained copy of the static storefront. It can also be opened directly at `glowroot/index.html`.
