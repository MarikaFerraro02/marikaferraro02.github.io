const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const panel = document.querySelector(".header-panel");
const mobile = window.matchMedia("(max-width: 740px)");
const languageKey = "mf-language";

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  panel.classList.toggle("open", open);
  panel.inert = mobile.matches && !open;
  document.body.classList.toggle("menu-open", open);
}

function syncMenu() {
  const focusInPanel = panel.contains(document.activeElement);
  const focusOnToggle = document.activeElement === toggle;
  toggle.hidden = !mobile.matches;
  setMenu(false);
  if (mobile.matches && focusInPanel) toggle.focus();
  if (!mobile.matches && focusOnToggle) panel.querySelector("a").focus();
}

header.classList.add("enhanced");
syncMenu();
mobile.addEventListener("change", syncMenu);
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
header.addEventListener("focusout", (event) => {
  if (toggle.getAttribute("aria-expanded") === "true" && event.relatedTarget && !header.contains(event.relatedTarget)) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) setMenu(false);
});

function rememberLanguage(language) {
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // The localized URL also works with storage disabled.
  }
}

const languageLinks = [...panel.querySelectorAll("[data-language]")];
for (const link of languageLinks) {
  link.addEventListener("click", () => rememberLanguage(link.dataset.language));
}
for (const link of header.querySelectorAll("[data-home-link]")) {
  link.addEventListener("click", () => rememberLanguage(document.documentElement.lang));
}
if (document.body.hasAttribute("data-default-home") && !window.location.hash) {
  const italian = languageLinks.find((link) => link.dataset.language === "it");
  try {
    if (italian && localStorage.getItem(languageKey) === "it") {
      window.location.replace(italian.href);
    }
  } catch {
    // Default to the language of the current URL.
  }
}

const homeLink = panel.querySelector("[data-home-nav]");
const sectionLinks = [...panel.querySelectorAll(".site-nav a[href^='#']")];
const sections = sectionLinks
  .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter(({ section }) => section)
  .sort((a, b) => a.section.offsetTop - b.section.offsetTop);

for (const { link, section } of sections) {
  link.addEventListener("click", () => {
    if (toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
}

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 8);
  const marker = header.offsetHeight + 64;
  let active;
  for (const entry of sections) {
    if (entry.section.getBoundingClientRect().top <= marker) active = entry;
  }
  if (sections.length) {
    if (active) homeLink.removeAttribute("aria-current");
    else homeLink.setAttribute("aria-current", "page");
  }
  for (const entry of sections) {
    if (entry === active) entry.link.setAttribute("aria-current", "location");
    else entry.link.removeAttribute("aria-current");
  }
}

let framePending = false;
function scheduleHeaderUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(() => {
    framePending = false;
    updateHeader();
  });
}
window.addEventListener("scroll", scheduleHeaderUpdate, { passive: true });
window.addEventListener("resize", scheduleHeaderUpdate);
updateHeader();
