const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".overlay_nav");
const menuLinks = document.querySelectorAll(".nav_item");

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
 
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});
