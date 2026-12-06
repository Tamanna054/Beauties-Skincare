(() => {
  const STORAGE_KEY = "glowroot-saved-articles";
  const articles = [
    {
      id: "vitamin-c",
      title: "Vitamin C: a bright start for your skin",
      category: "Ingredients",
      emoji: "🍊",
      readTime: 4,
      shortSummary: "Get to know this familiar antioxidant, how to layer it, and why consistency matters more than a complicated routine.",
      fullContent: [
        "Vitamin C is a popular antioxidant in skincare. It is often chosen to support a more even-looking, radiant complexion and to complement daily sun protection.",
        "Serums are commonly used in the morning after cleansing and before moisturizer and sunscreen. Formula strength and texture vary, so follow the product directions and start with a small amount.",
        "Keep the bottle closed and follow its storage instructions. If the formula changes color noticeably or your skin feels uncomfortable, pause use and check with the manufacturer or a skincare professional.",
        "Introduce one new product at a time. Pairing a new active with a gentle cleanser, moisturizer, and broad-spectrum sunscreen can keep a routine simple."
      ],
      skinType: ["Most skin types", "Sensitive: patch test first"],
      date: "2026-10-28"
    },
    {
      id: "niacinamide",
      title: "Niacinamide, the easy-going multitasker",
      category: "Ingredients",
      emoji: "🌿",
      readTime: 3,
      shortSummary: "A simple guide to niacinamide, its place in a balanced routine, and how to introduce it without overdoing things.",
      fullContent: [
        "Niacinamide is a form of vitamin B3 used in many moisturizers and serums. It is often included in routines for balanced-looking skin and to support the skin barrier.",
        "It can fit into morning or evening routines and is found in products with different strengths. A lower-strength formula may be a comfortable place to begin if you are new to it.",
        "Apply it according to the product directions, usually after cleansing and before moisturizer. It is compatible with many common ingredients, but a simple routine is easier to assess when you are trying something new.",
        "Give a new product time and watch how your skin responds. If persistent irritation occurs, stop using it and seek professional advice."
      ],
      skinType: ["Most skin types", "Oily", "Combination"],
      date: "2026-10-21"
    },
    {
      id: "hyaluronic-acid",
      title: "Hyaluronic acid for a softer hydration step",
      category: "Ingredients",
      emoji: "💧",
      readTime: 3,
      shortSummary: "Learn how this water-loving ingredient can add a light layer of hydration to a simple skincare routine.",
      fullContent: [
        "Hyaluronic acid is a humectant, which means it helps attract and hold water. Skincare products use different forms and textures, from lightweight serums to moisturizers.",
        "If you use a serum, apply it as directed. Many people find it comfortable to apply a hydrating layer to slightly damp skin and follow with moisturizer.",
        "A humectant is not a replacement for moisturizer. The right combination depends on your skin, the climate, and the product formula, so adjust based on comfort.",
        "If a product stings or causes ongoing irritation, discontinue it. A short, consistent routine is often more useful than adding several new layers at once."
      ],
      skinType: ["Most skin types", "Dry-feeling skin"],
      date: "2026-10-14"
    },
    {
      id: "salicylic-acid",
      title: "Salicylic acid: a gentle introduction",
      category: "Ingredients",
      emoji: "🫧",
      readTime: 4,
      shortSummary: "What to know about this exfoliating ingredient, including how to start slowly and avoid stacking too many actives.",
      fullContent: [
        "Salicylic acid is a beta hydroxy acid used in some cleansers and leave-on products. It is commonly chosen for oily-feeling skin and the look of clogged pores.",
        "Products vary in strength and use instructions. Start with the product label, use it less often at first, and avoid using several exfoliating products together until you know how your skin responds.",
        "A gentle cleanser and moisturizer can help keep the rest of your routine uncomplicated. Use sunscreen during the day, especially when using exfoliating products.",
        "Stop if you develop persistent burning, redness, or discomfort. People with a skin condition or questions about active ingredients should check with a qualified professional."
      ],
      skinType: ["Oily", "Combination", "Sensitive: seek advice first"],
      date: "2026-10-07"
    },
    {
      id: "retinol-basics",
      title: "Retinol basics: start slow, stay steady",
      category: "Ingredients",
      emoji: "🌙",
      readTime: 5,
      shortSummary: "A calm first look at retinol: when people use it, how to introduce it, and why a slower start is kinder.",
      fullContent: [
        "Retinol is a topical retinoid found in some over-the-counter skincare products. It is often used as part of an evening routine, but product directions and strengths vary.",
        "Begin with the label instructions and a low frequency. Apply a small amount to dry skin if directed, then use moisturizer. Avoid starting multiple active products at the same time.",
        "Temporary dryness or irritation can happen. Pause use if irritation is significant or persistent, and consider checking with a dermatologist about whether retinol is suitable for you.",
        "Retinoids are not suitable for everyone. If you are pregnant, planning pregnancy, or breastfeeding, ask a healthcare professional before using retinoid products."
      ],
      skinType: ["Experienced routines", "Ask a professional if unsure"],
      date: "2026-09-30"
    },
    {
      id: "sunscreen-how-to",
      title: "How to apply sunscreen (and remember to reapply)",
      category: "Sunscreen",
      emoji: "☀️",
      readTime: 4,
      shortSummary: "A practical guide to broad-spectrum sunscreen, an even application, and reapplying when you spend time outdoors.",
      fullContent: [
        "Choose a broad-spectrum sunscreen with SPF 30 or higher, and use it as the final step of your morning skincare routine. Follow the directions on the product label.",
        "Apply a generous, even layer to exposed skin, including often-missed areas such as the ears, neck, and hairline. Let it set before applying makeup if the product directions recommend it.",
        "Reapply as directed, especially after swimming, sweating, or towel-drying. Hats, shade, and protective clothing add helpful layers of sun protection.",
        "No sunscreen blocks every ray, and sunscreen is only one part of sun safety. Choose a formula you enjoy using so daily application feels easier."
      ],
      skinType: ["All skin types", "Choose a comfortable formula"],
      date: "2026-09-23"
    },
    {
      id: "skincare-myths",
      title: "Three skincare myths worth letting go",
      category: "Myths",
      emoji: "🪞",
      readTime: 4,
      shortSummary: "Your skin does not need to feel tight to be clean, and more products do not always mean better results.",
      fullContent: [
        "Myth one: a tight, squeaky feeling means your cleanser worked well. In reality, a cleanser should leave skin comfortable; a stripped feeling may be a cue to try a gentler formula.",
        "Myth two: oily skin does not need moisturizer. Every skin type can benefit from a comfortable moisturizer, though the texture that feels right will differ from person to person.",
        "Myth three: adding more active ingredients makes a routine more effective. Several new products at once can make it difficult to tell what is helping or irritating your skin.",
        "A dependable routine can be simple: cleanse gently, moisturize, and use sunscreen in the morning. Add other steps gradually when you have a clear reason."
      ],
      skinType: ["All skin types"],
      date: "2026-09-16"
    },
    {
      id: "water-and-diet",
      title: "Water, food, and what your skin can tell you",
      category: "Diet & Lifestyle",
      emoji: "🍓",
      readTime: 4,
      shortSummary: "A balanced look at everyday habits, hydration, and why skin health is about more than one food or one glass of water.",
      fullContent: [
        "Hydration and a varied, balanced diet support overall wellbeing. Drinking water is important for your body, but extra water alone is not a guaranteed fix for dry or blemish-prone skin.",
        "Skin can be influenced by many things, including genetics, hormones, environment, sleep, and skincare habits. One food is rarely the whole story for everyone.",
        "Notice patterns without putting pressure on yourself to follow restrictive rules. Regular meals, enough rest, and a gentle skincare routine are kinder starting points.",
        "If you have persistent skin concerns or think a food is affecting your health, a dermatologist or registered dietitian can offer guidance tailored to you."
      ],
      skinType: ["All skin types"],
      date: "2026-09-09"
    },
    {
      id: "patch-test",
      title: "How to patch test a new skincare product",
      category: "Routine",
      emoji: "🩹",
      readTime: 3,
      shortSummary: "A careful, practical way to try a new product on a small area before adding it to your regular routine.",
      fullContent: [
        "A patch test can help you notice an immediate reaction to a new product, though it cannot guarantee that you will never react later. Follow any testing instructions provided by the manufacturer.",
        "If no instructions are provided, apply a small amount to a discreet area of skin, such as the inner forearm, and leave it on as you normally would. Check the area over the next day or two.",
        "Do not test a product on broken or irritated skin. Stop using it if you notice a rash, swelling, burning, or persistent redness, and seek medical care for a severe reaction.",
        "Once a product seems comfortable, add it to your routine by itself. Introducing one new product at a time makes it easier to understand your skin's response."
      ],
      skinType: ["All skin types", "Especially helpful for sensitive skin"],
      date: "2026-09-02"
    }
  ];

  const categoryClasses = {
    Ingredients: "category-ingredients",
    Routine: "category-routine",
    Myths: "category-myths",
    Sunscreen: "category-sunscreen",
    "Diet & Lifestyle": "category-diet-lifestyle"
  };
  const categoryImages = {
    Ingredients: "photo-1598440947619-2c35fc9aa908.jpg",
    Routine: "photo-1556229010-6c3f2c9ca5f8.jpg",
    Myths: "photo-1556228720-195a672e8a03.jpg",
    Sunscreen: "photo-1596755389378-c31d21fd1273.jpg",
    "Diet & Lifestyle": "photo-1611930022073-b7a4ba5fcccd.jpg"
  };
  const articleImages = {
    "vitamin-c": "photo-1601049541289-9b1b7bbbfe19.jpg",
    niacinamide: "photo-1598440947619-2c35fc9aa908.jpg",
    "hyaluronic-acid": "photo-1612817288484-6f916006741a.jpg",
    "salicylic-acid": "photo-1556229010-6c3f2c9ca5f8.jpg",
    "retinol-basics": "photo-1608248543803-ba4f8c70ae0b.jpg",
    "sunscreen-how-to": "photo-1596755389378-c31d21fd1273.jpg",
    "skincare-myths": "photo-1556228720-195a672e8a03.jpg",
    "water-and-diet": "photo-1611930022073-b7a4ba5fcccd.jpg",
    "patch-test": "photo-1556228578-0d85b1a4d571.jpg"
  };
  const imagePath = window.location.pathname.includes("/glowroot/") ? "../assets/images/" : "assets/images/";
  const categoryNames = ["All", "Ingredients", "Routine", "Myths", "Sunscreen", "Diet & Lifestyle"];
  const featuredSection = document.querySelector(".featured-section");
  const featuredContainer = document.getElementById("featured-article");
  const articleGrid = document.getElementById("article-grid");
  const filterContainer = document.getElementById("category-filters");
  const searchInput = document.getElementById("article-search");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const modal = document.getElementById("article-modal");
  const modalScroll = document.getElementById("modal-scroll");
  const modalArticle = document.getElementById("modal-article");
  const modalClose = document.getElementById("modal-close");
  const progressBar = document.getElementById("reading-progress");
  const progressFill = document.getElementById("reading-progress-fill");
  const toast = document.getElementById("toast");
  let activeCategory = "All";
  let savedArticleIds = loadBookmarks();
  let lastFocusedElement = null;
  let toastTimer;
  let revealObserver;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function loadBookmarks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.every((id) => typeof id === "string")) {
        const knownIds = new Set(articles.map((article) => article.id));
        return saved.filter((id) => knownIds.has(id));
      }
      showToast("Saved articles could not be loaded. Your saved list has been reset.");
      return [];
    } catch (error) {
      showToast("Saved articles could not be loaded in this browser.");
      return [];
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedArticleIds));
      return true;
    } catch (error) {
      showToast("Your browser could not save this article.");
      return false;
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function formatDate(dateString) {
    return new Intl.DateTimeFormat("en", {
      month: "long",
      day: "numeric",
      year: "numeric"
    }).format(new Date(`${dateString}T12:00:00`));
  }

  function articleMeta(article) {
    const date = escapeHTML(article.date);
    return `<p class="article-meta"><span>${article.readTime} min read</span><span><time datetime="${date}">${formatDate(date)}</time></span></p>`;
  }

  function bookmarkButton(article, compact = false) {
    const isSaved = savedArticleIds.includes(article.id);
    const label = isSaved ? `Remove ${article.title} from saved articles` : `Save ${article.title}`;
    return `<button class="bookmark-button${compact ? " compact" : ""}" type="button" data-bookmark="${escapeHTML(article.id)}" aria-label="${escapeHTML(label)}" aria-pressed="${isSaved}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.8L6 21V4.75Z"/></svg><span>${isSaved ? "Saved" : "Save"}</span></button>`;
  }

  function articleVisual(article, className) {
    const image = articleImages[article.id] || categoryImages[article.category] || categoryImages.Ingredients;
    return `
      <div class="${className} article-visual ${categoryClasses[article.category]}" aria-hidden="true">
        <img src="${imagePath}${image}" alt="" loading="lazy" decoding="async">
        <span class="image-emoji">${escapeHTML(article.emoji)}</span>
        <span class="visual-caption">Beauties field notes</span>
      </div>`;
  }

  function renderFeaturedArticle(article) {
    if (!article) {
      featuredSection.hidden = true;
      featuredContainer.innerHTML = "";
      return;
    }
    featuredSection.hidden = false;
    featuredContainer.innerHTML = `
      <article class="featured-card reveal">
        ${articleVisual(article, "featured-image")}
        <div class="featured-copy">
          <span class="article-category ${categoryClasses[article.category]}">${escapeHTML(article.category)}</span>
          <h3>${escapeHTML(article.title)}</h3>
          <p class="article-summary">${escapeHTML(article.shortSummary)}</p>
          ${articleMeta(article)}
          <div class="featured-actions">
            <button class="button button-dark read-more" type="button" data-read="${escapeHTML(article.id)}">Read More <span aria-hidden="true">→</span></button>
            ${bookmarkButton(article)}
          </div>
        </div>
      </article>`;
  }

  function renderArticleCard(article) {
    return `
      <article class="article-card reveal">
        ${articleVisual(article, "article-image")}
        <div class="article-card-content">
          <span class="article-category ${categoryClasses[article.category]}">${escapeHTML(article.category)}</span>
          <h3>${escapeHTML(article.title)}</h3>
          <p class="article-summary">${escapeHTML(article.shortSummary)}</p>
          ${articleMeta(article)}
          <div class="card-actions">
            <button class="read-more" type="button" data-read="${escapeHTML(article.id)}">Read More <span aria-hidden="true">→</span></button>
            ${bookmarkButton(article, true)}
          </div>
        </div>
      </article>`;
  }

  function observeReveals() {
    const hiddenItems = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      hiddenItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    hiddenItems.forEach((item) => revealObserver.observe(item));
  }

  function filterByCategory(article) {
    if (activeCategory === "Saved") {
      return savedArticleIds.includes(article.id);
    }
    return activeCategory === "All" || article.category === activeCategory;
  }

  function searchArticles(article) {
    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) {
      return true;
    }
    return `${article.title} ${article.shortSummary}`.toLocaleLowerCase().includes(query);
  }

  function renderArticles() {
    const filteredArticles = articles.filter((article) => filterByCategory(article) && searchArticles(article));
    const featuredArticle = filteredArticles[0];
    renderFeaturedArticle(featuredArticle);
    articleGrid.innerHTML = filteredArticles.slice(1).map(renderArticleCard).join("");
    resultsCount.textContent = `${filteredArticles.length} ${filteredArticles.length === 1 ? "article" : "articles"}`;
    emptyState.hidden = filteredArticles.length > 0;
    updateSavedCount();
    observeReveals();
  }

  function updateSavedCount() {
    document.getElementById("saved-count").textContent = String(savedArticleIds.length);
  }

  function setActiveCategory(category) {
    activeCategory = categoryNames.includes(category) || category === "Saved" ? category : "All";
    filterContainer.querySelectorAll("[data-category]").forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function toggleBookmark(articleId) {
    const wasSaved = savedArticleIds.includes(articleId);
    savedArticleIds = wasSaved
      ? savedArticleIds.filter((id) => id !== articleId)
      : [...savedArticleIds, articleId];
    if (saveBookmarks()) {
      showToast(wasSaved ? "Article removed from your saved list." : "Article saved for later.");
    }
    renderArticles();
  }

  function openArticle(articleId, trigger) {
    const article = articles.find((item) => item.id === articleId);
    if (!article) {
      return;
    }
    lastFocusedElement = trigger;
    modalArticle.innerHTML = `
      <span class="article-category ${categoryClasses[article.category]}">${escapeHTML(article.category)}</span>
      <h2 id="modal-title">${escapeHTML(article.title)}</h2>
      ${articleMeta(article)}
      <p class="modal-summary" id="modal-summary">${escapeHTML(article.shortSummary)}</p>
      ${articleVisual(article, "modal-article-image")}
      <div class="article-content">${article.fullContent.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}</div>
      <div class="article-skin-types"><strong>Often suits</strong>${article.skinType.map((type) => `<span class="skin-tag">${escapeHTML(type)}</span>`).join("")}</div>`;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalScroll.scrollTop = 0;
    updateModalProgress();
    modalClose.focus();
  }

  function closeArticle() {
    if (modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && document.contains(lastFocusedElement)) {
      lastFocusedElement.focus();
    }
  }

  function updateModalProgress() {
    const scrollableDistance = modalScroll.scrollHeight - modalScroll.clientHeight;
    const percent = scrollableDistance > 0 ? (modalScroll.scrollTop / scrollableDistance) * 100 : 100;
    document.getElementById("modal-progress-fill").style.width = `${percent}%`;
  }

  function updateProgressBar() {
    const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollableDistance > 0 ? (window.scrollY / scrollableDistance) * 100 : 0;
    const progress = Math.min(100, Math.max(0, percent));
    progressFill.style.width = `${progress}%`;
    progressBar.setAttribute("aria-valuenow", String(Math.round(progress)));
  }

  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    setActiveCategory(button.dataset.category);
    renderArticles();
  });

  searchInput.addEventListener("input", renderArticles);
  articleGrid.addEventListener("click", handleArticleAction);
  featuredContainer.addEventListener("click", handleArticleAction);
  document.getElementById("clear-filters").addEventListener("click", clearFilters);
  document.getElementById("empty-reset").addEventListener("click", clearFilters);
  modalClose.addEventListener("click", closeArticle);
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-modal-dismiss")) {
      closeArticle();
    }
  });
  modalScroll.addEventListener("scroll", updateModalProgress, { passive: true });

  function handleArticleAction(event) {
    const readButton = event.target.closest("[data-read]");
    if (readButton) {
      openArticle(readButton.dataset.read, readButton);
      return;
    }
    const bookmark = event.target.closest("[data-bookmark]");
    if (bookmark) {
      toggleBookmark(bookmark.dataset.bookmark);
    }
  }

  function clearFilters() {
    setActiveCategory("All");
    searchInput.value = "";
    renderArticles();
  }

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) {
      return;
    }
    if (event.key === "Escape") {
      closeArticle();
      return;
    }
    if (event.key !== "Tab") {
      return;
    }
    const focusableElements = modal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (!firstElement || !lastElement) {
      event.preventDefault();
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });

  window.addEventListener("scroll", updateProgressBar, { passive: true });
  window.addEventListener("resize", updateProgressBar);

  function setupNewsletterSignup() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("newsletter-email");
      const message = document.getElementById("form-message");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        email.setAttribute("aria-invalid", "true");
        message.textContent = "Please enter a valid email address.";
        email.focus();
        return;
      }

      email.removeAttribute("aria-invalid");
      message.textContent = "Newsletter signups are not available in this static edition.";
    });
  }

  setActiveCategory("All");
  renderArticles();
  setupNewsletterSignup();
  updateProgressBar();
})();
