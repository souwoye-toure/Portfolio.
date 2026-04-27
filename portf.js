document.addEventListener("DOMContentLoaded", () => {
  console.log("JS OK");

  // =========================
  // MENU MOBILE
  // =========================
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("active");

      // accessibilité (aria-expanded)
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", !isExpanded);
    });
  }

  // =========================
  // SMOOTH SCROLL NAV LINKS
  // =========================
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");

      if (!href.startsWith("#")) return;

      const id = href.substring(1);
      const section = document.getElementById(id);

      if (!section) return;

      e.preventDefault();

      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // fermer menu mobile après clic
      nav?.classList.remove("active");
    });
  });

  // =========================
  // FADE-IN AU CHARGEMENT
  // =========================
  const fadeElements = document.querySelectorAll(".fade-in");

  function showFadeElements() {
    fadeElements.forEach((el) => {
      el.classList.add("visible");
    });
  }

  window.addEventListener("load", showFadeElements);

  // =========================
  // SCROLL ANIMATION (simple)
  // =========================
  const scrollElements = document.querySelectorAll(".scroll-anim");

  function handleScrollAnimation() {
    scrollElements.forEach((el) => {
      const rect = el.getBoundingClientRect();

      if (rect.top < window.innerHeight - 100) {
        el.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", handleScrollAnimation);
  window.addEventListener("load", handleScrollAnimation);

  // =========================
  // THEME DARK / LIGHT
  // =========================
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    body.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = body.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      body.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);

      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    const icon = themeToggle?.querySelector("i");
    if (!icon) return;

    icon.className = theme === "dark"
      ? "fas fa-sun"
      : "fas fa-moon";
  }

  // =========================
  // INTERSECTION OBSERVER
  // =========================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    }
  );

  document.querySelectorAll(".scroll-anim").forEach((el) => {
    observer.observe(el);
  });
});

