/* ============================================================
   CYAN // Portfolio interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile navigation ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-link");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
    } else {
      navLinks.classList.add("open");
      navToggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
    }
  });

  // Close menu when a link is clicked or on Escape
  links.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Scroll spy: highlight active nav link ---------- */
  const sections = document.querySelectorAll("main section[id]");

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let current = "hero";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) current = section.id;
    });

    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* ---------- Reveal elements + skill bars on scroll ---------- */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add("in-view"));
    document.querySelectorAll(".skill-card").forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- Typing effect in the hero terminal ---------- */
  const typeLine = document.getElementById("type-line");
  if (typeLine && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const phrases = ["help", "ls -la /skills", "sudo learn --more", "echo 'hello world'"];
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const text = phrases[phraseIndex];
      if (deleting) {
        charIndex--;
      } else {
        charIndex++;
      }
      typeLine.textContent = text.slice(0, charIndex);

      let delay = deleting ? 45 : 90;

      if (!deleting && charIndex === text.length) {
        deleting = true;
        delay = 1400; // pause when fully typed
      } else if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    };

    setTimeout(tick, 900);
  }

  /* ---------- Contact form validation (demo, no backend) ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  const setError = (field, invalid) => {
    field.classList.toggle("invalid", invalid);
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    status.classList.remove("error");

    let valid = true;
    const fields = form.querySelectorAll("input, textarea");

    fields.forEach((field) => {
      const value = field.value.trim();
      let invalid = value === "";

      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        invalid = true;
      }
      setError(field, invalid);
      if (invalid) valid = false;
    });

    if (!valid) {
      status.textContent = "[!] Please fill in all fields with valid values.";
      status.classList.add("error");
      return;
    }

    // Replace this with a real backend / form service when deploying.
    status.textContent = "[✓] Message ready! Connect a form service to send it.";
    form.reset();
  });

  // Clear the invalid state as the user corrects a field
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.value.trim()) setError(field, false);
    });
  });

  /* ---------- Current year in footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
