// Sadashivapura Agrahara — Lightweight Interactions (no dependencies)

(function () {
  "use strict";

  // 1. Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "Close" : "Menu";
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
      });
    });
  }

  // 2. Active navigation link on scroll
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 3. Sources category filter & text search
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const searchInput = document.getElementById("source-search");
  const sourceCards = Array.from(document.querySelectorAll(".source-card"));
  const sourceCount = document.getElementById("source-count");
  const emptyState = document.getElementById("sources-empty");

  let activeCategory = "all";

  function applySourceFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    sourceCards.forEach((card) => {
      const cat = card.dataset.category || "";
      const haystack = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
      const matchesCat = activeCategory === "all" || cat === activeCategory;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (sourceCount) {
      const total = sourceCards.length;
      sourceCount.textContent =
        visible === total
          ? `Showing all ${total} verified sources`
          : `Showing ${visible} of ${total} verified sources`;
    }

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visible === 0);
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      applySourceFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applySourceFilters);
  }

  applySourceFilters();

  // 4. Copy citation helper
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const citation = btn.dataset.citation || "";
      if (!citation) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(citation);
        btn.textContent = "Copied";
      } catch (_err) {
        const textarea = document.createElement("textarea");
        textarea.value = citation;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        btn.textContent = "Copied";
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    });
  });
})();
