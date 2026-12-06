(() => {
  const form = document.getElementById("contact-form");
  const successMessage = document.getElementById("form-success");
  const messageInput = document.getElementById("contact-message");
  const charCount = document.getElementById("message-count");
  const fields = {
    name: document.getElementById("contact-name"),
    email: document.getElementById("contact-email"),
    phone: document.getElementById("contact-phone"),
    skinType: document.getElementById("skin-type"),
    topic: document.getElementById("contact-topic"),
    message: messageInput
  };
  const validators = {
    name: validateName,
    email: validateEmail,
    phone: validatePhone,
    skinType: (value) => value ? "" : "Please choose your skin type, or select “Not sure.”",
    topic: (value) => value ? "" : "Please choose a topic.",
    message: validateMessage
  };
  let revealObserver;

  function validateName(value) {
    return value.trim().length >= 2 ? "" : "Please enter at least 2 characters for your name.";
  }

  function validateEmail(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailPattern.test(value.trim()) ? "" : "Please enter a valid email address.";
  }

  function validatePhone(value) {
    if (!value.trim()) {
      return "";
    }
    const digits = value.replace(/\D/g, "");
    return digits.length === 10 ? "" : "Please enter a 10-digit phone number.";
  }

  function validateMessage(value) {
    if (value.trim().length < 20) {
      return "Please write at least 20 characters so we can help.";
    }
    if (value.length > 500) {
      return "Your message must be 500 characters or fewer.";
    }
    return "";
  }

  function showError(fieldName, message) {
    const field = fields[fieldName];
    const error = document.getElementById(`${fieldName === "skinType" ? "skin-type" : fieldName}-error`);
    field.setAttribute("aria-invalid", "true");
    error.textContent = message;
    const status = field.closest(".form-field").querySelector(".field-status");
    if (status) {
      status.textContent = "";
    }
  }

  function clearError(fieldName, isValid) {
    const field = fields[fieldName];
    const error = document.getElementById(`${fieldName === "skinType" ? "skin-type" : fieldName}-error`);
    field.removeAttribute("aria-invalid");
    error.textContent = "";
    const status = field.closest(".form-field").querySelector(".field-status");
    if (status) {
      status.textContent = isValid && field.value.trim() ? "✓" : "";
    }
  }

  function validateField(fieldName) {
    const error = validators[fieldName](fields[fieldName].value);
    if (error) {
      showError(fieldName, error);
      return false;
    }
    clearError(fieldName, true);
    return true;
  }

  function updateCharCount() {
    charCount.textContent = `${messageInput.value.length}/500`;
    charCount.classList.toggle("is-limit", messageInput.value.length >= 475);
  }

  function handleSubmit(event) {
    event.preventDefault();
    successMessage.hidden = true;
    successMessage.textContent = "";
    const fieldNames = Object.keys(fields);
    const invalidFields = fieldNames.filter((fieldName) => !validateField(fieldName));
    if (invalidFields.length) {
      fields[invalidFields[0]].focus();
      return;
    }

    successMessage.textContent = "Your form details are valid, but this preview cannot send messages. Please email hello@beauties.example to reach the team.";
    successMessage.hidden = false;
    successMessage.focus();
  }

  function prefillFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const topicMap = {
      product: "Product Question",
      "product-question": "Product Question",
      order: "Order Help",
      "order-help": "Order Help",
      advice: "Skincare Advice",
      "skincare-advice": "Skincare Advice",
      feedback: "Feedback"
    };
    const skinTypeMap = {
      oily: "Oily",
      dry: "Dry",
      combination: "Combination",
      sensitive: "Sensitive",
      "not sure": "Not sure",
      "not-sure": "Not sure"
    };
    const topic = params.get("topic");
    const skinType = params.get("type");
    if (topic) {
      fields.topic.value = topicMap[topic.trim().toLowerCase()] || "";
    }
    if (skinType) {
      fields.skinType.value = skinTypeMap[skinType.trim().toLowerCase()] || "";
    }
  }

  function setupLiveValidation() {
    Object.keys(fields).forEach((fieldName) => {
      fields[fieldName].addEventListener("input", () => {
        if (fields[fieldName].getAttribute("aria-invalid") === "true" || fields[fieldName].value) {
          validateField(fieldName);
        }
      });
      fields[fieldName].addEventListener("change", () => {
        if (fields[fieldName].value || fields[fieldName].getAttribute("aria-invalid") === "true") {
          validateField(fieldName);
        }
      });
    });
  }

  function setupRevealAnimation() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  form.addEventListener("submit", handleSubmit);
  messageInput.addEventListener("input", updateCharCount);
  setupLiveValidation();
  prefillFromUrl();
  updateCharCount();
  setupRevealAnimation();
})();
