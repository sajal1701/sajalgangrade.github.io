/* Progressive enhancement: links and case studies also work without JavaScript. */
"use strict";
document.documentElement.classList.add("js");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
if (menuButton && navigation) {
  menuButton.hidden = false;
  const closeMenu = () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  };
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  });
  const closeOnFocusLeave = (event) => {
    if (menuButton.getAttribute("aria-expanded") === "true" &&
        !navigation.contains(event.relatedTarget) && event.relatedTarget !== menuButton) {
      closeMenu();
    }
  };
  navigation.addEventListener("focusout", closeOnFocusLeave);
  menuButton.addEventListener("focusout", closeOnFocusLeave);
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (menuButton.getAttribute("aria-expanded") === "true" &&
        !navigation.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", closeMenu);
}
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
