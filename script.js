document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initResourceFilter();
  initJoinForm();
});

function initMobileMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const navbar = document.querySelector(".navbar");

  if (!toggleBtn || !navbar) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initResourceFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const subjectBlocks = document.querySelectorAll("[data-subject]");

  if (!filterButtons.length || !subjectBlocks.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      subjectBlocks.forEach((block) => {
        const matches = selected === "all" || block.dataset.subject === selected;
        block.style.display = matches ? "" : "none";
      });
    });
  });
}


function initJoinForm() {
  const form = document.querySelector(".join-form");
  if (!form) return;

  const STORAGE_KEY = "psmc_member_registration";

  const statusBox = document.createElement("div");
  statusBox.className = "form-status";
  statusBox.setAttribute("role", "status");
  statusBox.setAttribute("aria-live", "polite");
  form.appendChild(statusBox);

  const saved = readSavedRegistration(STORAGE_KEY);
  if (saved) {
    renderStatus(
      statusBox,
      "info",
      `Saved registration found for ${saved.name} (Grade ${saved.grade}). You can update and resubmit anytime.`
    );
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const gradeSelect = document.getElementById("grade");
    const interestsInput = document.getElementById("interests");
    const suggestionsInput = document.getElementById("suggestions");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const grade = gradeSelect ? gradeSelect.value.trim() : "";
    const interests = interestsInput ? interestsInput.value.trim() : "";
    const suggestions = suggestionsInput ? suggestionsInput.value.trim() : "";

    if (name.length < 2) {
      renderStatus(statusBox, "error", "Please enter your full name.");
      nameInput?.focus();
      return;
    }

    if (!email || !emailInput.checkValidity()) {
      renderStatus(statusBox, "error", "Please enter a valid email address.");
      emailInput?.focus();
      return;
    }

    if (!grade) {
      renderStatus(statusBox, "error", "Please select your grade level.");
      gradeSelect?.focus();
      return;
    }

    if (interests.length < 5) {
      renderStatus(statusBox, "error", "Please share at least one science or math interest.");
      interestsInput?.focus();
      return;
    }

    const record = {
      name,
      email,
      grade,
      interests,
      suggestions,
      savedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota/privacy-mode errors
    }

    renderStatus(
      statusBox,
      "success",
      `Welcome, ${name}! Your registration details have been saved locally on this device.`
    );
  });
}

function readSavedRegistration(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function renderStatus(container, type, message) {
  container.className = `form-status form-status--${type}`;
  container.textContent = message;
}
