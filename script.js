// Menu toggle functionality
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  const body = document.body;

  // Toggle menu on button click
  if (menuBtn) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      body.classList.toggle("menu-active");
    });
  }

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (menu && menuBtn && !menu.contains(event.target) && !menuBtn.contains(event.target)) {
      body.classList.remove("menu-active");
    }
  });

  // Close menu when pressing Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu) {
      body.classList.remove("menu-active");
    }
  });

  // Close menu when clicking on a link
  const menuLinks = document.querySelectorAll("#menu a");
  menuLinks.forEach(link => {
    link.addEventListener("click", function () {
      body.classList.remove("menu-active");
    });
  });
});
