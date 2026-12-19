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
  .filter((link) => link.hash) // ページ内リンクだけを対象にする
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
// ↓PC画面の右下　タイトルと連絡こちら欄
window.addEventListener("scroll", updateCurrentNav, { passive: true });
window.addEventListener("resize", updateCurrentNav);
updateCurrentNav();

const galleryHero = document.querySelector(".sp-header");
const floatingPanel = document.querySelector(".floating-panel");


if (galleryHero && floatingPanel) {
    const panelObserver = new IntersectionObserver(([entry]) => {
        floatingPanel.classList.toggle("is-visible", !entry.isIntersecting);
    });

    panelObserver.observe(galleryHero);
}

// 花が転がる
function updateFloatingPanelAtBottom() {
    if (!floatingPanel) return;

    const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

    floatingPanel.classList.toggle("is-at-bottom", atBottom);
}

window.addEventListener("scroll", updateFloatingPanelAtBottom, {
    passive: true,
});
window.addEventListener("resize", updateFloatingPanelAtBottom);
updateFloatingPanelAtBottom();