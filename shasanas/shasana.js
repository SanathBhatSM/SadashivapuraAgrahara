// Shared EN / ಕನ್ನಡ switcher & copy citation helper for dedicated shasana pages

(function () {
  "use strict";

  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const textNodes = Array.from(document.querySelectorAll("[data-en]"));
  const htmlNodes = Array.from(document.querySelectorAll("[data-en-html]"));
  const pageTitleEl = document.querySelector("title");
  const enTitle = pageTitleEl ? pageTitleEl.textContent : "";
  const knTitle = (pageTitleEl && pageTitleEl.dataset.knTitle) || enTitle;

  let currentLang = "en";

  function setLanguage(lang) {
    currentLang = lang === "kn" ? "kn" : "en";
    document.documentElement.lang = currentLang;
    if (currentLang === "kn") {
      document.documentElement.setAttribute("translate", "no");
      document.documentElement.classList.add("notranslate");
    } else {
      document.documentElement.removeAttribute("translate");
      document.documentElement.classList.remove("notranslate");
    }
    if (pageTitleEl) pageTitleEl.textContent = currentLang === "kn" ? knTitle : enTitle;

    textNodes.forEach((el) => {
      const val = currentLang === "kn" ? el.dataset.kn : el.dataset.en;
      if (val !== undefined) el.textContent = val;
    });

    htmlNodes.forEach((el) => {
      const val = currentLang === "kn" ? el.dataset.knHtml : el.dataset.enHtml;
      if (val !== undefined) el.innerHTML = val;
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem("sa_lang", currentLang);
    } catch (_err) {
      // Ignore storage restrictions
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.citation || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_err) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const restoreEn = btn.dataset.en || "Copy citation";
      const restoreKn = btn.dataset.kn || "ಉಲ್ಲೇಖ ನಕಲಿಸಿ";
      btn.textContent = currentLang === "kn" ? "ನಕಲಿಸಲಾಗಿದೆ" : "Copied";
      setTimeout(() => {
        btn.textContent = currentLang === "kn" ? restoreKn : restoreEn;
      }, 1600);
    });
  });

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("sa_lang");
    if (saved === "kn" || saved === "en") initialLang = saved;
  } catch (_err) {
    // Ignore storage restrictions
  }
  setLanguage(initialLang);
})();
