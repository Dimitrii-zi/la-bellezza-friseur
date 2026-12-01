import "./style.css";

/* ---------- header state on scroll ---------- */

const header = document.querySelector("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- reveal on scroll ---------- */

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-in"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
}

/* ---------- mobile menu ---------- */

const toggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const menuLinks = mobileMenu.querySelectorAll("a");

function openMenu() {
  mobileMenu.hidden = false;
  document.body.classList.add("is-locked");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "Menü schließen");
  requestAnimationFrame(() => mobileMenu.classList.add("is-open"));
}

function closeMenu() {
  mobileMenu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Menü öffnen");
  document.body.classList.remove("is-locked");
  window.setTimeout(() => {
    if (toggle.getAttribute("aria-expanded") === "false") mobileMenu.hidden = true;
  }, 300);
}

toggle.addEventListener("click", () => {
  if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
  else openMenu();
});

menuLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 860 && toggle.getAttribute("aria-expanded") === "true") closeMenu();
});

/* ---------- active navigation link ---------- */

const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}

/* ---------- current year ---------- */

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
