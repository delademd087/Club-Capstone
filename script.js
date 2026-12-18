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