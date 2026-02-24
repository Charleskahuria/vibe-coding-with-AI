// JAVASCRIPT THEME TOGGLE LOGIC

(function () {
  const html = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const label = document.getElementById("toggle-label");

  // ── 1. Read saved preference or default to 'dark' ──
  const saved = localStorage.getItem("theme") || "dark";
  applyTheme(saved, false); // false = no transition on first load

  // ── 2. Click handler ──
  btn.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  // ── 3. Core apply function ──
  function applyTheme(theme, animate) {
    if (animate) {
      // Enable smooth transition class for one frame
      document.body.classList.add("theme-transitioning");
      setTimeout(
        () => document.body.classList.remove("theme-transitioning"),
        500,
      );
    }

    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateLabel(theme);
    updateAriaLabel(theme);
  }

  // ── 4. Update button label text ──
  function updateLabel(theme) {
    label.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }

  // ── 5. Accessibility ──
  function updateAriaLabel(theme) {
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    );
  }

  // ── 6. Respect OS preference if no saved choice ──
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  if (!localStorage.getItem("theme")) {
    applyTheme(mq.matches ? "light" : "dark", false);
  }
  mq.addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) {
      applyTheme(e.matches ? "light" : "dark", true);
    }
  });
})();
