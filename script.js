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