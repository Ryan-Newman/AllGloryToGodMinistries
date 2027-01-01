(function () {
  "use strict";
  var THEME_DEFAULTS = { illuminated: "dark", parchment: "light", revival: "dark" };
  var root = document.documentElement;
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function currentTheme() { return root.getAttribute("data-theme") || "illuminated"; }
  function currentMode() { return root.getAttribute("data-mode") || "dark"; }

  function applyTheme(theme, mode, persist) {
    if (!THEME_DEFAULTS[theme]) theme = "illuminated";
    if (mode !== "light" && mode !== "dark") mode = THEME_DEFAULTS[theme];
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-mode", mode);
    root.style.colorScheme = mode;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim() || "#0A0907");
    document.querySelectorAll(".theme-select").forEach(function (el) { el.value = theme; });
    var toggle = document.getElementById("mode-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
      toggle.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
      toggle.querySelector(".icon-sun").hidden = mode !== "dark";
      toggle.querySelector(".icon-moon").hidden = mode !== "light";
    }
    if (persist) {
      localStorage.setItem("agtg-theme", theme);
      localStorage.setItem("agtg-mode", mode);
    }
  }

  applyTheme(currentTheme(), currentMode(), false);

  document.querySelectorAll(".theme-select").forEach(function (el) {
    el.addEventListener("change", function () {
      var theme = el.value;
      var explicit = localStorage.getItem("agtg-mode-explicit") === "1";
      var mode = explicit ? currentMode() : THEME_DEFAULTS[theme];
      applyTheme(theme, mode, true);
    });
  });

  var modeToggle = document.getElementById("mode-toggle");
  if (modeToggle) {
    modeToggle.addEventListener("click", function () {
      var next = currentMode() === "dark" ? "light" : "dark";
      localStorage.setItem("agtg-mode-explicit", "1");
      applyTheme(currentTheme(), next, true);
    });
  }

  var header = document.getElementById("site-header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav-drawer");
  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    var menuIcon = toggle.querySelector(".icon-menu");
    var closeIcon = toggle.querySelector(".icon-close");
    if (open) {
      menuIcon.setAttribute("hidden", "");
      closeIcon.removeAttribute("hidden");
    } else {
      menuIcon.removeAttribute("hidden");
      closeIcon.setAttribute("hidden", "");
    }
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("menu-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }
})();
