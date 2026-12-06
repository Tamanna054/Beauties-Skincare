(() => {
  const STORAGE_KEY = "glowroot-routine-progress";
  const skinNames = {
    oily: "Oily",
    dry: "Dry",
    combination: "Combination",
    sensitive: "Sensitive",
  };

  // Routine guidance for each skin type and time of day is rendered as cards.
  const routineData = {
    oily: {
      morning: [
        { title: "Cleanser", description: "Wash away overnight oil with a gentle, low-foam cleanse. Skin should feel fresh, never squeaky.", ingredient: "Niacinamide", tip: "Use lukewarm water and keep cleansing to about 30 seconds." },
        { title: "Toner", description: "A lightweight, alcohol-free toner adds a first layer of hydration without a heavy feel.", ingredient: "Green tea", tip: "Press it in with clean hands instead of rubbing with a cotton pad." },
        { title: "Serum", description: "A light serum can support a balanced-looking complexion and help skin feel comfortable.", ingredient: "Niacinamide", tip: "Start with a few drops; more product won’t make it work faster." },
        { title: "Moisturizer", description: "Even oily skin benefits from a light layer that helps keep moisture in.", ingredient: "Hyaluronic acid", tip: "Look for a light gel-cream texture that feels comfortable on your skin." },
        { title: "Sunscreen", description: "Finish with broad-spectrum SPF 30 or higher to help protect your skin every day.", ingredient: "Zinc oxide", tip: "Apply generously as your final morning step and reapply outdoors." },
      ],
      night: [
        { title: "Cleanser", description: "Gently remove sunscreen, oil, and the day’s buildup without stripping your skin.", ingredient: "Glycerin", tip: "If you wore makeup, take it off gently before your regular cleanse." },
        { title: "Toner", description: "Add a light, soothing layer after cleansing to help skin feel refreshed.", ingredient: "Green tea", tip: "Skip toner if your skin feels sensitive or tight that evening." },
        { title: "Serum", description: "Choose a simple, lightweight serum and let your skin adjust before adding anything new.", ingredient: "Niacinamide", tip: "Use it consistently rather than layering several active products." },
        { title: "Moisturizer", description: "Seal in comfortable hydration with a breathable, non-heavy moisturizer.", ingredient: "Ceramides", tip: "Smooth it over slightly damp skin to help hold on to moisture." },
      ],
    },
    dry: {
      morning: [
        { title: "Cleanser", description: "Start with a creamy, gentle cleanse that leaves your skin feeling soft and at ease.", ingredient: "Glycerin", tip: "If your skin feels very dry, a quick lukewarm rinse may be enough in the morning." },
        { title: "Toner", description: "A hydrating, fragrance-free toner can add a comfortable layer after cleansing.", ingredient: "Rose water", tip: "Pat a thin layer on while skin is still a little damp." },
        { title: "Serum", description: "Layer a hydrating serum to help your skin feel supple and cared for.", ingredient: "Hyaluronic acid", tip: "Apply onto damp skin and follow with moisturizer." },
        { title: "Moisturizer", description: "A richer moisturizer helps nourish dry-feeling skin and keep hydration from escaping.", ingredient: "Ceramides", tip: "Take a little extra time on areas that tend to feel tight." },
        { title: "Sunscreen", description: "Finish with broad-spectrum SPF 30 or higher for everyday sun protection.", ingredient: "Zinc oxide", tip: "Choose a comfortable, moisturizing formula and reapply outdoors." },
      ],
      night: [
        { title: "Cleanser", description: "Wash away the day with a creamy cleanser that respects your skin’s moisture barrier.", ingredient: "Glycerin", tip: "Use your fingertips and avoid hot water, which can add to dryness." },
        { title: "Toner", description: "A gentle hydrating toner gives your evening routine a soft, comforting start.", ingredient: "Rose water", tip: "Pat it in gently instead of wiping or rubbing your skin." },
        { title: "Serum", description: "Use a simple moisture-supporting serum to leave skin feeling supple overnight.", ingredient: "Hyaluronic acid", tip: "A small amount on damp skin is usually plenty." },
        { title: "Moisturizer", description: "Finish with a nourishing cream to seal in moisture while you rest.", ingredient: "Ceramides", tip: "If you use an oil, apply it after your moisturizer only if it suits your skin." },
      ],
    },
    combination: {
      morning: [
        { title: "Cleanser", description: "Choose a balanced, gentle cleanser that refreshes oily areas without drying drier patches.", ingredient: "Glycerin", tip: "Use a light touch across your whole face—no need to scrub your T-zone." },
        { title: "Toner", description: "A soothing, lightweight toner can add hydration without leaving skin feeling coated.", ingredient: "Green tea", tip: "Apply a little extra to areas that feel dry, not oily." },
        { title: "Serum", description: "A simple balancing serum helps keep your routine easy and comfortable across different areas.", ingredient: "Niacinamide", tip: "Introduce it gradually and pay attention to how each area feels." },
        { title: "Moisturizer", description: "Use a comfortable, light moisturizer all over, with an extra dab on dry patches if needed.", ingredient: "Ceramides", tip: "You can use a little less over areas that already feel hydrated." },
        { title: "Sunscreen", description: "Protect every part of your face with broad-spectrum SPF 30 or higher.", ingredient: "Zinc oxide", tip: "Apply evenly, including around the hairline, and reapply outdoors." },
      ],
      night: [
        { title: "Cleanser", description: "Gently remove the day’s buildup while keeping both dry and oily areas comfortable.", ingredient: "Glycerin", tip: "A soft, thorough cleanse matters more than a strong foaming wash." },
        { title: "Toner", description: "Add a light layer of hydration to help skin feel balanced after cleansing.", ingredient: "Green tea", tip: "If one area feels dry, gently pat on a second thin layer there." },
        { title: "Serum", description: "Keep your serum step simple and choose a formula your skin already tolerates.", ingredient: "Niacinamide", tip: "Avoid introducing another new active on the same night." },
        { title: "Moisturizer", description: "Finish with a flexible moisturizer, adding a touch more only where your skin needs it.", ingredient: "Ceramides", tip: "Let the serum settle before applying your moisturizer." },
      ],
    },
    sensitive: {
      morning: [
        { title: "Cleanser", description: "Cleanse with a fragrance-free, extra-gentle formula—or rinse with water if that feels better.", ingredient: "Colloidal oat", tip: "Keep water lukewarm and pat your face dry with a soft towel." },
        { title: "Toner", description: "A toner is optional; choose a simple, fragrance-free hydrating formula if your skin likes one.", ingredient: "Panthenol", tip: "Skip this step if your skin is feeling reactive today." },
        { title: "Serum", description: "A short-ingredient-list serum can add hydration without overcomplicating your routine.", ingredient: "Centella asiatica", tip: "Patch test first and introduce just one new product at a time." },
        { title: "Moisturizer", description: "Use a gentle, barrier-supporting cream to leave skin feeling calm and comfortable.", ingredient: "Ceramides", tip: "Press it on softly instead of rubbing." },
        { title: "Sunscreen", description: "Choose a broad-spectrum SPF 30 or higher that feels comfortable on your skin.", ingredient: "Zinc oxide", tip: "Try a small patch first; reapply as directed when you’re outdoors." },
      ],
      night: [
        { title: "Cleanser", description: "Gently wash away sunscreen and the day with a mild, fragrance-free cleanser.", ingredient: "Colloidal oat", tip: "Avoid scrubbing or using very hot water." },
        { title: "Toner", description: "This step is optional. If you use one, keep it fragrance-free and soothing.", ingredient: "Panthenol", tip: "Leave it out whenever your skin feels unsettled." },
        { title: "Serum", description: "Choose one familiar, gentle serum to support a comfortable-feeling routine.", ingredient: "Centella asiatica", tip: "Skip new actives while your skin is feeling sensitive." },
        { title: "Moisturizer", description: "Apply a simple, nourishing moisturizer to help support your skin barrier overnight.", ingredient: "Ceramides", tip: "A thin, even layer is enough; comfort comes before extra steps." },
      ],
    },
  };

  const progress = readProgress();
  let hasPersonalizedSkinType = false;
  let selectedSkin = getInitialSkin();
  let selectedTime = "morning";

  function getInitialSkin() {
    const validTypes = Object.keys(skinNames);
    const queryType = new URLSearchParams(window.location.search).get("type")?.toLowerCase();
    if (validTypes.includes(queryType)) {
      hasPersonalizedSkinType = true;
      return queryType;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("glowroot-skin-quiz-result") || "null");
      if (saved && validTypes.includes(saved.type)) {
        hasPersonalizedSkinType = true;
        return saved.type;
      }
    } catch (error) {
      console.warn("The saved skin quiz result could not be read.", error);
    }
    return "oily";
  }

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch {
      return {};
    }
  }

  function progressKey() {
    return `${selectedSkin}-${selectedTime}`;
  }

  function getSteps() {
    return routineData[selectedSkin][selectedTime];
  }

  function renderSteps() {
    const steps = getSteps();
    const savedSteps = Array.isArray(progress[progressKey()]) ? progress[progressKey()] : [];
    document.querySelector("#routine-subtitle").textContent = `${skinNames[selectedSkin]} skin routine`;
    const savedSkinMessage = document.querySelector("#saved-skin-type");
    if (savedSkinMessage) {
      savedSkinMessage.textContent = hasPersonalizedSkinType ? `Your skin type: ${skinNames[selectedSkin]}` : "";
      savedSkinMessage.hidden = !hasPersonalizedSkinType;
    }
    const shopLink = document.querySelector("#routine-shop-link");
    if (shopLink) shopLink.href = `products.html?type=${encodeURIComponent(selectedSkin)}`;
    document.querySelector("#progress-label").textContent = `Your ${selectedTime} progress`;
    document.querySelector("#routine-panel").setAttribute("aria-labelledby", `${selectedTime}-tab`);
    document.querySelector("#routine-steps").innerHTML = steps.map((step, index) => {
      const isDone = savedSteps.includes(index);
      return `
        <article class="step-card${isDone ? " is-done" : ""}" style="animation-delay:${index * 45}ms">
          <span class="step-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div class="step-copy">
            <p class="step-kicker">Step ${index + 1}</p>
            <h4>${step.title}</h4>
            <p class="step-description">${step.description}</p>
            <div class="ingredient-tip">
              <p><strong>Look for:</strong> ${step.ingredient}</p>
              <p><strong>Pro tip:</strong> ${step.tip}</p>
            </div>
          </div>
          <label class="step-done"><input type="checkbox" data-step="${index}"${isDone ? " checked" : ""}><span>Done</span></label>
        </article>`;
    }).join("");
    updateProgress();
  }

  function updateProgress() {
    const steps = getSteps();
    const completed = Array.isArray(progress[progressKey()]) ? progress[progressKey()].length : 0;
    const percentage = steps.length ? (completed / steps.length) * 100 : 0;
    document.querySelector("#progress-count").textContent = `${completed} of ${steps.length} complete`;
    document.querySelector("#progress-fill").style.width = `${percentage}%`;
    document.querySelector("#progress-track").setAttribute("aria-valuemax", String(steps.length));
    document.querySelector("#progress-track").setAttribute("aria-valuenow", String(completed));
    document.querySelector("#progress-encouragement").textContent = completed === steps.length
      ? "Beautifully done. A little care goes a long way."
      : completed > 0
        ? "Lovely progress. Keep going at your own pace."
        : "One little step at a time. You’ve got this.";
    document.querySelector("#routine-finish").hidden = completed !== steps.length;
  }

  function animateRoutineChange() {
    const panel = document.querySelector("#routine-panel");
    panel.classList.remove("is-changing");
    void panel.offsetWidth;
    panel.classList.add("is-changing");
    renderSteps();
  }

  document.querySelectorAll(".skin-card").forEach((button) => {
    const isSelected = button.dataset.skin === selectedSkin;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.addEventListener("click", () => {
      selectedSkin = button.dataset.skin;
      document.querySelectorAll(".skin-card").forEach((card) => {
        const isActive = card === button;
        card.classList.toggle("is-active", isActive);
        card.setAttribute("aria-pressed", String(isActive));
      });
      animateRoutineChange();
    });
  });

  document.querySelectorAll(".routine-tab").forEach((button) => {
    button.addEventListener("click", () => {
      selectedTime = button.dataset.time;
      document.querySelectorAll(".routine-tab").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });
      animateRoutineChange();
    });
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextTab = document.querySelector(event.key === "ArrowRight" ? "#night-tab" : "#morning-tab");
      nextTab.focus();
      nextTab.click();
    });
  });

  document.querySelector("#routine-steps").addEventListener("change", (event) => {
    const checkbox = event.target.closest("input[data-step]");
    if (!checkbox) return;
    const stepIndex = Number(checkbox.dataset.step);
    const completed = new Set(Array.isArray(progress[progressKey()]) ? progress[progressKey()] : []);
    if (checkbox.checked) completed.add(stepIndex);
    else completed.delete(stepIndex);
    progress[progressKey()] = [...completed].sort((a, b) => a - b);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      document.querySelector("#progress-encouragement").textContent = "Progress is updated, but couldn’t be saved on this device.";
    }
    checkbox.closest(".step-card").classList.toggle("is-done", checkbox.checked);
    updateProgress();
  });

  renderSteps();
})();
