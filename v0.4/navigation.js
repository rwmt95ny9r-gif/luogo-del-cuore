const header = document.querySelector             ("header");
const menu = document.querySelector                   (".menubtn");
const nav = document.querySelector             ("#nav");
const topButton = document.querySelector                   ("#back-to-top");

if (menu && nav) {
  function toggleMenu(open         ) {
    nav .classList.toggle("open", open);
    menu .setAttribute("aria-expanded", String(open));
  }
  menu.addEventListener("click", () =>
    toggleMenu(menu.getAttribute("aria-expanded") === "false"),
  );
  nav.addEventListener("click", () => toggleMenu(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });
  const desktop = window.matchMedia("(min-width: 1001px)");
  desktop.addEventListener("change", () => toggleMenu(false));
}

if (header) {
  const updateHeaderHeight = () =>
    document.documentElement.style.setProperty("--header-height", header.getBoundingClientRect().height + "px");
  updateHeaderHeight();
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(header);
  }
  window.addEventListener("resize", updateHeaderHeight, { passive: true });
}

if (topButton) {
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    // On shorter legal pages, show the arrow halfway through the available scroll.
    const threshold = Math.min(620, Math.max(0, scrollable / 2));
    topButton.hidden = scrollable <= 0 || window.scrollY <= threshold;
  };
  topButton.addEventListener("click", () => {
    header?.querySelector             (".brand")?.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  window.addEventListener("load", updateScrollUI);
}

export {};
