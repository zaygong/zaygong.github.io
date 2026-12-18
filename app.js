// Zerui Gong (Zay) Portfolio — Disciplined, Accessible Interactions (v2)

// Live Melbourne Clock
function updateMelbourneClock() {
  const el = document.getElementById("melbourneClock");
  if (!el) return;
  try {
    const fmt = new Intl.DateTimeFormat("en-AU", {
      timeZone: "Australia/Melbourne",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZoneName: "short"
    });
    el.textContent = "MELBOURNE · " + fmt.format(new Date()).toUpperCase();
  } catch {
    el.textContent = "MELBOURNE, AU";
  }
}
updateMelbourneClock();
setInterval(updateMelbourneClock, 30000);

// Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    scrollProgress.style.width = pct + "%";
  }, { passive: true });
}

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Explicit Marquee Pause / Play Control + Reduced Motion Awareness
const marqueeBand = document.getElementById("marqueeBand");
const marqueeToggle = document.getElementById("marqueeToggle");
if (marqueeBand && marqueeToggle) {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = prefersReduced;

  function syncMarquee() {
    marqueeBand.classList.toggle("is-paused", paused);
    marqueeToggle.setAttribute("aria-pressed", String(paused));
    marqueeToggle.textContent = paused ? "Play" : "Pause";
    marqueeToggle.setAttribute("aria-label", paused ? "Play organisations ticker" : "Pause organisations ticker");
  }

  syncMarquee();
  marqueeToggle.addEventListener("click", () => {
    paused = !paused;
    syncMarquee();
  });
}

// Category Filter Tabs on Selected Work
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
if (filterBtns.length && projectCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(/\s+/).filter(Boolean);
        const show = target === "all" || cats.includes(target);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

// Image Lightbox (shared by home page DORO archive and standalone project pages)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocused = null;

function openLightbox(src, caption, altText) {
  if (!lightbox || !lightboxImg || !src) return;
  lastFocused = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = altText || caption || "";
  if (lightboxCaption) lightboxCaption.textContent = caption || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (lightboxImg) lightboxImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  if (!el.hasAttribute("tabindex") && el.tagName !== "BUTTON" && el.tagName !== "A") {
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
  }
  const trigger = () => {
    const img = el.querySelector("img");
    openLightbox(el.dataset.lightbox, el.dataset.caption || "", img ? img.alt : "");
  };
  el.addEventListener("click", trigger);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      trigger();
    }
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
