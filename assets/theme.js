(() => {
  const btn = document.querySelector("[data-theme-toggle]");
  const searchInput = document.querySelector(".topbar-search input");

  const SUN_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  if (btn) {
    const sync = (theme) => {
      btn.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("title", theme === "dark" ? "Светлая тема" : "Тёмная тема");
    };
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    sync(current);

    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("okno-theme", next);
      } catch {}
      sync(next);
    });
  }

  // Mobile filter-bar dropdown popovers (huarun.win interaction)
  const filterBar = document.querySelector("[data-mobile-filter-bar]");
  if (filterBar) {
    const closeAll = () => {
      filterBar.querySelectorAll("[data-filter-dropdown-btn]").forEach((b) => {
        b.classList.remove("open");
        b.setAttribute("aria-expanded", "false");
      });
      filterBar.querySelectorAll("[data-filter-dropdown-menu]").forEach((m) => {
        m.hidden = true;
      });
    };

    filterBar.querySelectorAll("[data-filter-dropdown-btn]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const menu = trigger.parentElement?.querySelector("[data-filter-dropdown-menu]");
        if (!menu) return;
        const wasOpen = !menu.hidden;
        closeAll();
        if (!wasOpen) {
          menu.hidden = false;
          trigger.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!filterBar.contains(e.target)) closeAll();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });
  }

  // Cmd/Ctrl+K or '/' focuses topbar search just like huarun.win
  document.addEventListener("keydown", (e) => {
    if (!searchInput) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
      e.preventDefault();
      searchInput.focus();
    }
  });
})();
