/** @jsxRuntime classic */
const { useEffect, useState } = React;

const products = [
  { id: "cleanser", name: "Soft Start Gel Cleanser", category: "cleanser", categoryLabel: "Face wash", size: "150 ml", description: "A fresh, gentle cleanse", price: 24, rating: 128, tag: "BESTSELLER", image: "photo-1608248543803-ba4f8c70ae0b" },
  { id: "serum", name: "Dew Theory Face Serum", category: "serum", categoryLabel: "Serum", size: "30 ml", description: "A silky daily layer", price: 38, rating: 96, tag: "A DAILY FAVOURITE", image: "photo-1601049541289-9b1b7bbbfe19" },
  { id: "cream", name: "Cloud Nine Daily Cream", category: "moisturizer", categoryLabel: "Moisturizer", size: "50 ml", description: "Your comfort-zone cream", price: 32, rating: 84, tag: "MOST LOVED", image: "photo-1556228720-195a672e8a03" },
  { id: "spf", name: "Sunday Kind Mineral SPF", category: "sunscreen", categoryLabel: "Sunscreen", size: "50 ml", description: "A light daily sunscreen", price: 29, rating: 72, tag: "SUNNY DAY ESSENTIAL", image: "photo-1556228578-0d85b1a4d571" },
  { id: "mask", name: "Sunday Slow Face Mask", category: "mask", categoryLabel: "Face masks", size: "75 ml", description: "A quiet moment for your skin", price: 27, rating: 63, tag: "WEEKEND FAVOURITE", image: "photo-1570172619644-dfd03ed5d881" },
];

const categories = [
  { name: "Face wash", key: "cleanser", image: "photo-1556229010-6c3f2c9ca5f8" },
  { name: "Serum", key: "serum", image: "photo-1601049541289-9b1b7bbbfe19" },
  { name: "Moisturizer", key: "moisturizer", image: "photo-1556228720-195a672e8a03" },
  { name: "Sunscreen", key: "sunscreen", image: "photo-1556228578-0d85b1a4d571" },
  { name: "Face masks", key: "mask", image: "photo-1570172619644-dfd03ed5d881" },
];

const reviews = [
  { initials: "AM", name: "Anna M.", text: "The cleanser has become my favourite little reset at the end of the day. My routine finally feels easy." },
  { initials: "JL", name: "Jess L.", text: "Everything feels so considered, from the products to the packaging. The daily cream is a new staple." },
  { initials: "SK", name: "Sam K.", text: "I love how simple the collection is. I found a few things I reach for every morning, no overthinking." },
];

function Icon({ name }) {
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    heart: <path d="M20.4 8.7c0 4.2-8.4 10-8.4 10s-8.4-5.8-8.4-10A4.4 4.4 0 0 1 12 6.1a4.4 4.4 0 0 1 8.4 2.6Z" />,
    bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

function ProductCard({ product, saved, onToggleWishlist, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=900&q=80`} alt={product.name} loading="lazy" />
        <span className="product-tag">{product.tag}</span>
        <button className="heart" type="button" aria-label={`${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`} aria-pressed={saved} onClick={() => onToggleWishlist(product.id)}>
          <Icon name="heart" />
        </button>
      </div>
      <div className="product-info">
        <div className="product-title-row"><h3>{product.name}</h3><span className="price">${product.price}</span></div>
        <p className="product-detail">{product.size} <span>·</span> {product.description}</p>
        <p className="rating"><span aria-label="5 out of 5 stars">★★★★★</span> <small>({product.rating})</small></p>
        <button className="button button-outline" type="button" onClick={() => onAddToCart(product.name)}>Add to bag <span aria-hidden="true">+</span></button>
      </div>
    </article>
  );
}

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [email, setEmail] = useState("");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const [newsletterError, setNewsletterError] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("search-active");
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("search-active");
    };
  }, [searchOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = !activeCategory || product.category === activeCategory;
    const matchesSearch = !normalizedQuery || `${product.name} ${product.categoryLabel}`.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  function showToast(message) {
    setToast(message);
  }

  function toggleWishlist(productId) {
    const isSaved = wishlist.includes(productId);
    setWishlist((current) => isSaved ? current.filter((id) => id !== productId) : [...current, productId]);
    const product = products.find((item) => item.id === productId);
    showToast(isSaved ? "Removed from your wishlist" : `${product.name} saved to your wishlist`);
  }

  function selectCategory(event, category) {
    event.preventDefault();
    setActiveCategory(category);
    setSearchQuery("");
    document.querySelector("#bestsellers").scrollIntoView({ behavior: "smooth" });
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setNewsletterError(true);
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }
    setNewsletterError(false);
    setNewsletterMessage("You're on the list. Look out for a little lovely in your inbox!");
    setEmail("");
  }

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <div className="announcement">A little treat for your ritual: <strong>15% off your first order</strong> <span aria-hidden="true">·</span> Complimentary shipping over $50</div>
      <header className="site-header">
        <nav className="main-nav page-width" aria-label="Main navigation">
          <button className="icon-button menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Icon name={mobileMenuOpen ? "close" : "menu"} /></button>
          <a className="wordmark" href="#home" onClick={closeMobileMenu} aria-label="Beauties home">Beauties<span>.</span></a>
          <div className={`nav-links${mobileMenuOpen ? " open" : ""}`}>
            <a href="#home" onClick={closeMobileMenu}>Home</a><a href="#bestsellers" onClick={closeMobileMenu}>Shop</a><a href="#categories" onClick={closeMobileMenu}>Categories</a><a href="#about" onClick={closeMobileMenu}>About</a><a href="#contact" onClick={closeMobileMenu}>Contact</a>
          </div>
          <div className="nav-actions">
            <button className="icon-button" type="button" aria-label="Search products" title="Search" onClick={() => { setSearchQuery(""); setSearchOpen(true); }}><Icon name="search" /></button>
            <a className="icon-button" href="#bestsellers" aria-label={`View wishlist, ${wishlist.length} items`} title="Wishlist"><Icon name="heart" /><span className="counter" aria-live="polite">{wishlist.length}</span></a>
            <a className="icon-button" href="#bestsellers" aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`} title="Shopping bag"><Icon name="bag" /><span className="counter" aria-live="polite">{cartCount}</span></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">A softer kind of skincare</p>
            <h1 id="hero-title">Glow Naturally,<br /><em>Feel Beautiful.</em></h1>
            <p className="hero-description">Thoughtful formulas and everyday essentials, made to make your skin feel like its most comfortable self.</p>
            <a className="button button-dark" href="#bestsellers">Shop the collection <span aria-hidden="true">↗</span></a>
            <div className="hero-note"><span className="note-mark" aria-hidden="true">✳</span><span>Carefully chosen. Lovely to use.<br /><strong>Your daily moment, made meaningful.</strong></span></div>
          </div>
          <div className="hero-visual"><img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=85" alt="A considered arrangement of skincare products on a warm, sunlit surface" /><div className="hero-stamp"><span>GOOD SKIN<br />GOOD MOOD</span><b aria-hidden="true">✳</b></div><div className="hero-caption"><span>THE EVERYDAY EDIT</span><span>01 / 05</span></div></div>
        </section>

        <section className="category-section section-pad" id="categories" aria-labelledby="category-title">
          <div className="page-width"><div className="section-heading"><div><p className="eyebrow">A ritual for every day</p><h2 id="category-title">Find your <em>feel-good</em></h2></div><a className="text-link" href="#bestsellers" onClick={() => setActiveCategory("")}>Explore all products <span aria-hidden="true">↗</span></a></div>
            <div className="category-grid">{categories.map((category, index) => <a className="category-card" href="#bestsellers" key={category.key} onClick={(event) => selectCategory(event, category.key)}><img src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=900&q=80`} alt={`${category.name} skincare`} loading="lazy" /><span className="category-number">0{index + 1}</span><span className="category-label">{category.name}<span aria-hidden="true">↗</span></span></a>)}</div>
          </div>
        </section>

        <section className="product-section section-pad" id="bestsellers" aria-labelledby="bestsellers-title">
          <div className="page-width"><div className="section-heading"><div><p className="eyebrow">The ones you come back to</p><h2 id="bestsellers-title">Good things, <em>on repeat.</em></h2></div>{activeCategory ? <button className="text-link clear-filter" type="button" onClick={() => setActiveCategory("")}>Show all products <span aria-hidden="true">×</span></button> : <a className="text-link" href="#bestsellers" onClick={() => setActiveCategory("")}>Shop all <span aria-hidden="true">↗</span></a>}</div>
            <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} saved={wishlist.includes(product.id)} onToggleWishlist={toggleWishlist} onAddToCart={(name) => { setCartCount((count) => count + 1); showToast(`${name} added to your bag`); }} />)}</div>
            {visibleProducts.length === 0 && <p className="no-results">No products found. Try another search.</p>}
          </div>
        </section>

        <section className="promo-section" aria-labelledby="promo-title"><div className="promo-image"><img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=2000&q=85" alt="Skincare essentials arranged in a calm, sunlit setting" loading="lazy" /></div><div className="promo-content"><p className="eyebrow">A little more you-time</p><h2 id="promo-title">Your Skin<br />Deserves <em>the Best.</em></h2><p>Meet the feel-good formulas that make a few quiet minutes feel like your own.</p><a className="button button-light" href="#bestsellers" onClick={() => setActiveCategory("")}>Discover the collection <span aria-hidden="true">↗</span></a></div><span className="promo-index" aria-hidden="true">Beauties / 2026</span></section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-title"><div className="page-width"><div className="about-intro"><p className="eyebrow">Our kind of beauty</p><h2 id="about-title">Good care feels<br /><em>like coming home.</em></h2><p>We believe skincare can be simple, considered, and a little bit lovely. Beauties brings together everyday essentials chosen with care, so your routine feels like a moment for you.</p></div><div className="values-grid"><article className="value-item"><span className="value-icon" aria-hidden="true">✳</span><h3>Thoughtful ingredients</h3><p>Considered formulas, with ingredient choices we can feel good about.</p></article><article className="value-item"><span className="value-icon" aria-hidden="true">♡</span><h3>Kind to your routine</h3><p>Easy-to-love essentials designed to fit into the day you already have.</p></article><article className="value-item"><span className="value-icon" aria-hidden="true">✧</span><h3>Curated with care</h3><p>A well-edited collection, so finding your next favourite feels simple.</p></article><article className="value-item"><span className="value-icon" aria-hidden="true">☼</span><h3>Here for you</h3><p>Real people, thoughtful service, and a little extra care at every step.</p></article></div></div></section>

        <section className="reviews-section section-pad" aria-labelledby="reviews-title"><div className="page-width"><div className="section-heading"><div><p className="eyebrow">Kind words, real routines</p><h2 id="reviews-title">A little love <em>from you.</em></h2></div><div className="review-score"><span aria-label="5 out of 5 stars">★★★★★</span><small>4.9 / 5 from our community</small></div></div><div className="review-grid">{reviews.map((review, index) => <article className={`review-card${index === 1 ? " review-featured" : ""}`} key={review.initials}><div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“{review.text}”</blockquote><div className="review-author"><span className="review-avatar">{review.initials}</span><span><strong>{review.name}</strong><small>Verified customer</small></span></div></article>)}</div></div></section>

        <section className="newsletter-section" aria-labelledby="newsletter-title"><div className="newsletter-inner page-width"><div><p className="eyebrow">A note from Beauties</p><h2 id="newsletter-title">A little lovely<br /><em>in your inbox.</em></h2></div><div className="newsletter-copy"><p>New favourites, thoughtful little updates, and 15% off your first order. Only the good stuff.</p><form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate><label className="visually-hidden" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" name="email" type="email" placeholder="Your email address" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setNewsletterMessage(""); }} /><button type="submit">Join us <span aria-hidden="true">↗</span></button></form><p className={`form-message${newsletterError ? " error" : ""}`} aria-live="polite">{newsletterMessage}</p></div></div></section>
      </main>

      <footer className="site-footer" id="contact"><div className="footer-main page-width"><div className="footer-brand"><a className="wordmark" href="#home">Beauties<span>.</span></a><p>Glow Naturally,<br />Feel Beautiful.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">ig</a><a href="https://pinterest.com" aria-label="Pinterest" target="_blank" rel="noreferrer">p</a><a href="https://tiktok.com" aria-label="TikTok" target="_blank" rel="noreferrer">tk</a></div></div><div className="footer-column"><h2>Explore</h2><a href="#home">Home</a><a href="#bestsellers">Shop all</a><a href="#categories">Categories</a><a href="#about">Our story</a></div><div className="footer-column"><h2>Here to help</h2><a href="mailto:hello@beauties.example">Contact us</a><a href="mailto:hello@beauties.example?subject=Shipping%20question">Shipping &amp; returns</a><a href="mailto:hello@beauties.example?subject=Product%20question">Product questions</a><a href="mailto:hello@beauties.example?subject=Order%20help">Order help</a></div><div className="footer-note"><span aria-hidden="true">✳</span><p>A little more care<br />in every little thing.</p></div></div><div className="footer-bottom page-width"><p>© 2026 Beauties. All rights reserved.</p><p>Made for your everyday ritual.</p><a href="#home">Back to top ↑</a></div></footer>

      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true" aria-labelledby="search-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}><div className="search-panel"><div className="search-top"><p id="search-title">Find your feel-good</p><button className="icon-button" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><Icon name="close" /></button></div><label className="visually-hidden" htmlFor="product-search">Search products</label><input id="product-search" type="search" placeholder="Try cleanser, serum, moisturizer..." autoComplete="off" value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setActiveCategory(""); }} autoFocus /><p className="search-hint">Search our collection by product or category. {normalizedQuery && `${visibleProducts.length} result${visibleProducts.length === 1 ? "" : "s"} shown below.`}</p></div></div>}
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
