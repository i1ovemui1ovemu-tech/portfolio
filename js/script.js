const ham = document.querySelector(".hamburger");
const menu = document.querySelector("nav");

ham.addEventListener("click", () => {
    ham.classList.toggle("active");
    menu.classList.toggle("open");
});

document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("open");
        ham.classList.remove("active");
    });
});




const activeNavLinks = [...document.querySelectorAll(".nav-list a")];
const navSections = activeNavLinks
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);

function updateCurrentNav() {
  const marker = window.innerHeight * 0.35;
  let currentSection = navSections[0];

  navSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) {
      currentSection = section;
    }
  });

  activeNavLinks.forEach((link) => {
    link.classList.toggle(
      "is-current",
      link.hash === `#${currentSection.id}`
    );
  });
}

window.addEventListener("scroll", updateCurrentNav, { passive: true });
window.addEventListener("resize", updateCurrentNav);
updateCurrentNav();