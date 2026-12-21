(() => {
  const form = document.querySelector("[data-filter-form]");
  const grid = document.querySelector("[data-filter-grid]");
  const countEl = document.querySelector("[data-filter-count]");
  const emptyEl = document.querySelector("[data-filter-empty]");
  const resetBtns = document.querySelectorAll("[data-filter-reset]");
  if (!form || !grid) return;

  const cards = Array.from(grid.querySelectorAll("[data-filter-item]"));
  const qInput = form.querySelector('input[name="q"]');
  const platformSel = form.querySelector('select[name="platform"]');
  const coreSel = form.querySelector('select[name="core"]');
  const licenseSel = form.querySelector('select[name="license"]');
  const priceSel = form.querySelector('select[name="price"]');
  const sortSel = form.querySelector('select[name="sort"]');
  const topbarSearchInput = document.querySelector(".topbar-search input");

  const params = new URLSearchParams(window.location.search);
  if (qInput && params.has("q")) qInput.value = params.get("q") || "";
  if (topbarSearchInput && params.has("q")) topbarSearchInput.value = params.get("q") || "";
  if (platformSel && params.has("platform")) platformSel.value = params.get("platform") || "";
  if (coreSel && params.has("core")) coreSel.value = params.get("core") || "";
  if (licenseSel && params.has("license")) licenseSel.value = params.get("license") || "";
  if (priceSel && params.has("price")) priceSel.value = params.get("price") || "";
  if (sortSel && params.has("sort")) sortSel.value = params.get("sort") || "recommended";

  function apply() {
    const q = (qInput?.value || "").trim().toLowerCase();
    const platform = platformSel?.value || "";
    const core = coreSel?.value || "";
    const license = licenseSel?.value || "";
    const price = priceSel?.value || "";
    const sort = sortSel?.value || "recommended";

    const visible = [];
    for (const card of cards) {
      const plats = (card.dataset.platforms || "").split(",").filter(Boolean);
      const cores = (card.dataset.cores || "").split(",").filter(Boolean);
      const matchQ = !q || (card.dataset.search || "").includes(q) || card.textContent.toLowerCase().includes(q);
      const matchPlat = !platform || plats.includes(platform);
      const matchCore = !core || cores.includes(core);
      const matchLic = !license || card.dataset.license === license;
      const matchPrice = !price || card.dataset.free === price;

      const show = matchQ && matchPlat && matchCore && matchLic && matchPrice;
      card.hidden = !show;
      if (show) visible.push(card);
    }

    visible.sort((a, b) => {
      if (sort === "name") {
        return (a.dataset.name || "").localeCompare(b.dataset.name || "", "ru");
      }
      if (sort === "popular") {
        return Number(b.dataset.pop || 0) - Number(a.dataset.pop || 0);
      }
      const rankDiff = Number(a.dataset.rank || 9999) - Number(b.dataset.rank || 9999);
      if (rankDiff !== 0) return rankDiff;
      return Number(b.dataset.pop || 0) - Number(a.dataset.pop || 0);
    });

    for (const card of visible) {
      grid.appendChild(card);
    }

    if (countEl) {
      countEl.textContent = `Показано: ${visible.length} из ${cards.length}`;
    }
    if (emptyEl) {
      emptyEl.hidden = visible.length > 0;
    }

    const hasActiveFilter = Boolean(q || platform || core || license || price);
    resetBtns.forEach((btn) => {
      if (btn.closest("[data-filter-form]")) {
        btn.hidden = !hasActiveFilter;
      }
    });
  }

  function resetAll() {
    if (qInput) qInput.value = "";
    if (topbarSearchInput) topbarSearchInput.value = "";
    if (platformSel) platformSel.value = "";
    if (coreSel) coreSel.value = "";
    if (licenseSel) licenseSel.value = "";
    if (priceSel) priceSel.value = "";
    if (sortSel) sortSel.value = "recommended";
    if (window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    apply();
  }

  if (topbarSearchInput && qInput) {
    topbarSearchInput.addEventListener("input", () => {
      qInput.value = topbarSearchInput.value;
      apply();
    });
  }

  form.addEventListener("input", apply);
  form.addEventListener("change", apply);
  resetBtns.forEach((btn) => btn.addEventListener("click", resetAll));
  apply();
})();
