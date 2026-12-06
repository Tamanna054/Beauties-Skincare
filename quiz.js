(() => {
  const RESULT_KEY = "glowroot-skin-quiz-result";
  const skinResults = {
    oily: {
      name: "Oily Skin",
      emoji: "💧",
      description: "Your skin tends to produce more oil, especially through the T-zone. A gentle cleanse and lightweight hydration can help keep your routine feeling fresh and comfortable.",
      ingredients: ["Niacinamide", "Green tea", "Hyaluronic acid"],
      routineType: "oily",
    },
    dry: {
      name: "Dry Skin",
      emoji: "🌾",
      description: "Your skin may feel tight or thirsty and appreciate a little extra comfort. Gentle cleansing and moisture-supporting layers can help your skin feel soft and cared for.",
      ingredients: ["Ceramides", "Glycerin", "Hyaluronic acid"],
      routineType: "dry",
    },
    combination: {
      name: "Combination Skin",
      emoji: "🌿",
      description: "Your skin may feel oilier in some areas and drier in others. A balanced, gentle routine gives you room to care for each area as it needs.",
      ingredients: ["Niacinamide", "Green tea", "Ceramides"],
      routineType: "combination",
    },
    sensitive: {
      name: "Sensitive Skin",
      emoji: "🌸",
      description: "Your skin may react easily to new products or feel more comfortable with a simple approach. Gentle, fragrance-free choices and slow introductions can be helpful.",
      ingredients: ["Colloidal oat", "Centella asiatica", "Ceramides"],
      routineType: "sensitive",
    },
  };

  const questions = [
    {
      text: "How does your skin feel an hour after washing your face?",
      options: [
        { text: "Shiny, especially around my forehead and nose", type: "oily" },
        { text: "Tight, rough, or a little flaky", type: "dry" },
        { text: "Shiny in some spots but tight in others", type: "combination" },
        { text: "Uncomfortable, red, or easily bothered", type: "sensitive" },
      ],
    },
    {
      text: "How quickly does your T-zone (forehead and nose) become shiny?",
      options: [
        { text: "Quite quickly, within a few hours", type: "oily" },
        { text: "It rarely gets shiny", type: "dry" },
        { text: "My T-zone shines, but my cheeks don’t", type: "combination" },
        { text: "It varies; products can make it feel reactive", type: "sensitive" },
      ],
    },
    {
      text: "How often do new products cause redness or stinging?",
      options: [
        { text: "Not usually; I mostly notice extra shine", type: "oily" },
        { text: "Not often, but my skin can feel dry or tight", type: "dry" },
        { text: "Occasionally, mostly on dry areas", type: "combination" },
        { text: "Yes, my skin often reacts or feels stingy", type: "sensitive" },
      ],
    },
    {
      text: "How noticeable are your pores?",
      options: [
        { text: "Noticeable across much of my face", type: "oily" },
        { text: "Small or hard to notice", type: "dry" },
        { text: "More visible around my nose than my cheeks", type: "combination" },
        { text: "They vary; my skin reacts more than I notice pores", type: "sensitive" },
      ],
    },
    {
      text: "How does your skin feel when you skip moisturizer?",
      options: [
        { text: "Comfortable, but it gets shiny later", type: "oily" },
        { text: "Dry, tight, or thirsty", type: "dry" },
        { text: "Tight on my cheeks but fine in my T-zone", type: "combination" },
        { text: "Uncomfortable or easily irritated", type: "sensitive" },
      ],
    },
  ];

  const answers = Array(questions.length).fill(null);
  let currentQuestion = 0;
  const questionContent = document.querySelector("#question-content");
  const questionTitle = document.querySelector("#question-title");
  const optionsContainer = document.querySelector("#answer-options");
  const nextButton = document.querySelector("#next-button");
  const resultPanel = document.querySelector("#result-panel");
  const quizForm = document.querySelector("#quiz-form");
  const progressBar = document.querySelector("#progress-track");

  function readSavedResult() {
    try {
      const saved = JSON.parse(localStorage.getItem(RESULT_KEY) || "null");
      return saved && skinResults[saved.type] ? saved : null;
    } catch {
      return null;
    }
  }

  function renderQuestion() {
    const question = questions[currentQuestion];
    questionTitle.textContent = question.text;
    optionsContainer.innerHTML = question.options.map((option, index) => {
      const inputId = `answer-${currentQuestion}-${index}`;
      const isChecked = answers[currentQuestion] === option.type;
      return `
        <div class="answer-option">
          <input id="${inputId}" type="radio" name="question-${currentQuestion}" value="${option.type}"${isChecked ? " checked" : ""}>
          <label class="answer-card" for="${inputId}">
            <span class="answer-mark" aria-hidden="true">✓</span>
            <span>${option.text}</span>
          </label>
        </div>`;
    }).join("");

    document.querySelector("#question-count").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    const percent = Math.round(((currentQuestion + 1) / questions.length) * 100);
    document.querySelector("#progress-percent").textContent = `${percent}%`;
    document.querySelector("#progress-fill").style.width = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(currentQuestion + 1));
    document.querySelector("#back-button").disabled = currentQuestion === 0;
    nextButton.disabled = answers[currentQuestion] === null;
    nextButton.innerHTML = currentQuestion === questions.length - 1
      ? 'See my result <span aria-hidden="true">→</span>'
      : 'Next <span aria-hidden="true">→</span>';
    document.querySelector("#validation-message").textContent = "";
    questionContent.classList.remove("is-entering");
    void questionContent.offsetWidth;
    questionContent.classList.add("is-entering");
  }

  function selectOption(event) {
    const input = event.target.closest('input[type="radio"]');
    if (!input) return;
    answers[currentQuestion] = input.value;
    nextButton.disabled = false;
    document.querySelector("#validation-message").textContent = "";
  }

  function calculateResult() {
    const scores = { oily: 0, dry: 0, combination: 0, sensitive: 0 };
    answers.forEach((type) => {
      if (type && Object.prototype.hasOwnProperty.call(scores, type)) scores[type] += 1;
    });

    const highestScore = Math.max(...Object.values(scores));
    const winners = Object.keys(scores).filter((type) => scores[type] === highestScore);
    return winners.length === 1 ? winners[0] : "combination";
  }

  function showResult(type) {
    const result = skinResults[type];
    const savedResult = { type, answers: [...answers] };
    let resultSaved = true;
    try {
      localStorage.setItem(RESULT_KEY, JSON.stringify(savedResult));
    } catch {
      resultSaved = false;
    }

    document.querySelector("#result-emoji").textContent = result.emoji;
    document.querySelector("#result-title").textContent = result.name;
    document.querySelector("#result-description").textContent = result.description;
    document.querySelector("#result-note").textContent = resultSaved
      ? "A helpful starting point, not a diagnosis. Your skin can change over time."
      : "Your result is available for this visit, but couldn’t be saved on this device.";
    document.querySelector("#ingredient-list").innerHTML = result.ingredients
      .map((ingredient) => `<li>${ingredient}</li>`).join("");
    const routineRecommendations = {
      oily: {
        morning: ["Gentle cleanser", "Lightweight serum", "Gel moisturizer", "Broad-spectrum sunscreen"],
        night: ["Gentle cleanser", "Optional soothing toner", "Lightweight serum", "Comfortable moisturizer"]
      },
      dry: {
        morning: ["Cream cleanser or lukewarm rinse", "Hydrating serum", "Nourishing moisturizer", "Broad-spectrum sunscreen"],
        night: ["Cream cleanser", "Hydrating serum", "Nourishing moisturizer"]
      },
      combination: {
        morning: ["Balanced gentle cleanser", "Lightweight serum", "Flexible moisturizer", "Broad-spectrum sunscreen"],
        night: ["Gentle cleanser", "Optional hydrating toner", "Simple serum", "Flexible moisturizer"]
      },
      sensitive: {
        morning: ["Fragrance-free gentle cleanser", "Optional soothing layer", "Barrier-supporting moisturizer", "Comfortable sunscreen"],
        night: ["Fragrance-free gentle cleanser", "Optional soothing layer", "Familiar gentle serum", "Barrier-supporting moisturizer"]
      }
    };
    const recommendations = routineRecommendations[type];
    document.querySelector("#result-routine").innerHTML = ["morning", "night"].map((time) => `
      <article class="result-routine-card">
        <h4>${time === "morning" ? "Morning routine" : "Night routine"}</h4>
        <ol>${recommendations[time].map((step) => `<li>${step}</li>`).join("")}</ol>
      </article>`).join("");
    document.querySelector("#routine-link").href = `routine.html?type=${encodeURIComponent(result.routineType)}`;
    document.querySelector("#products-link").href = `products.html?type=${encodeURIComponent(result.routineType)}`;
    quizForm.hidden = true;
    resultPanel.hidden = false;
    resultPanel.focus();
  }

  function goToQuestion(index) {
    currentQuestion = index;
    renderQuestion();
    questionContent.querySelector('input[type="radio"]:checked, input[type="radio"]')?.focus();
  }

  function restartQuiz() {
    answers.fill(null);
    currentQuestion = 0;
    try {
      localStorage.removeItem(RESULT_KEY);
    } catch {
      document.querySelector("#validation-message").textContent = "Couldn’t clear the saved result from this device.";
    }
    resultPanel.hidden = true;
    quizForm.hidden = false;
    renderQuestion();
    questionContent.querySelector('input[type="radio"]')?.focus();
  }

  quizForm.addEventListener("change", selectOption);
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answers[currentQuestion] === null) {
      document.querySelector("#validation-message").textContent = "Choose an answer to continue.";
      return;
    }
    if (currentQuestion === questions.length - 1) {
      showResult(calculateResult());
      return;
    }
    goToQuestion(currentQuestion + 1);
  });

  document.querySelector("#back-button").addEventListener("click", () => {
    if (currentQuestion > 0) goToQuestion(currentQuestion - 1);
  });

  document.querySelector("#restart-button").addEventListener("click", restartQuiz);
  document.querySelector("#retake-button").addEventListener("click", restartQuiz);

  const savedResult = readSavedResult();
  if (savedResult) showResult(savedResult.type);
  else renderQuestion();
})();
