// ============================================================================
// APP.JS — Lógica interactiva del Expediente Técnico Audi A4 B7 (2927 DKR)
// Seguro (escapeHtml), modular, offline-ready y exportable a data.js (GitHub)
// ============================================================================

(function () {
  const STORAGE_KEY = window.AUDI_STORAGE_KEY || "audi_a4_2927dkr_state_v4";

  // ==========================================================================
  // UTILIDADES & SEGURIDAD
  // ==========================================================================
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function safeUrl(raw) {
    const s = String(raw ?? "").trim();
    if (!s) return "";
    if (/^(javascript|data|vbscript):/i.test(s)) return "";
    return s;
  }

  function localTodayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  const fmtKm = (n) =>
    n != null && n !== "" && !Number.isNaN(Number(n))
      ? Number(n).toLocaleString("es-ES") + " km"
      : "—";

  const fmtEur = (n) =>
    Number(n || 0).toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + " €";

  function fmtDate(iso) {
    if (!iso) return "Sin registro";
    const parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  function daysUntil(isoDate) {
    if (!isoDate) return null;
    const target = new Date(isoDate + "T00:00:00");
    const today = new Date(localTodayIso() + "T00:00:00");
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function addMonthsIso(isoDate, months) {
    if (!isoDate || !months) return null;
    const d = new Date(isoDate + "T00:00:00");
    d.setMonth(d.getMonth() + Number(months));
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  const sortByDateDesc = (arr) =>
    [...(arr || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  const isPdfPath = (p) => /\.pdf(\?|$)/i.test(p || "");
  const isHtmlPath = (p) => /\.html?(\?|$)/i.test(p || "");
  const isDocFile = (p) => isPdfPath(p) || isHtmlPath(p);

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label}: ${text}`));
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  // Fallback limpio si una imagen añadida manualmente no existe
  window.__imgErr = function (img) {
    const wrap = img.parentElement;
    if (!wrap) return;
    const fallback = document.createElement("div");
    fallback.className = "img-broken";
    fallback.textContent = "Imagen no encontrada";
    wrap.replaceChildren(fallback);
  };

  // ==========================================================================
  // ICONOS SVG INLINE (SIN EMOJIS)
  // ==========================================================================
  const SVG = {
    check: `<svg class="ico ico-xs" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
    alert: `<svg class="ico ico-xs" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    copy: `<svg class="ico ico-xs" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    receipt: `<svg class="ico" viewBox="0 0 24 24"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>`,
    shield: `<svg class="ico" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    activity: `<svg class="ico" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    search: `<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    file: `<svg class="ico" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    fileLg: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    external: `<svg class="ico ico-xs" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    chevron: `<svg class="ico ico-xs" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`,
    clock: `<svg class="ico ico-xs" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>`,
    map: `<svg class="ico ico-xs" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    info: `<svg class="ico ico-xs" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    car: `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
    wrench: `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    trash: `<svg class="ico ico-xs" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`
  };

  // ==========================================================================
  // ESTADO & PERSISTENCIA (localStorage + Restaurar desde data.js)
  // ==========================================================================
  let hasLocalChanges = false;

  function loadState() {
    const base = JSON.parse(JSON.stringify(window.AUDI_DATA));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return base;
      const parsed = JSON.parse(saved);
      if (parsed && parsed.vehicle && Array.isArray(parsed.timeline)) {
        hasLocalChanges = true;
        if (!Array.isArray(parsed.documents)) parsed.documents = base.documents || [];
        if (!Array.isArray(parsed.diagnosticProtocol)) parsed.diagnosticProtocol = base.diagnosticProtocol || [];
        return parsed;
      }
    } catch (e) {
      console.warn("No se pudo leer localStorage, usando data.js base.", e);
    }
    return base;
  }

  let state = loadState();

  function updateLocalChangeUI() {
    const dot = document.getElementById("unsavedDot");
    const resetBtn = document.getElementById("btnResetLocal");
    if (dot) dot.classList.toggle("visible", hasLocalChanges);
    if (resetBtn) resetBtn.classList.toggle("hidden", !hasLocalChanges);
  }

  function saveState() {
    state.vehicle.lastUpdated = localTodayIso();
    hasLocalChanges = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Error guardando en localStorage:", e);
    }
    updateLocalChangeUI();
  }

  document.getElementById("btnResetLocal").addEventListener("click", () => {
    if (!confirm("¿Descartar los cambios guardados en este navegador y recargar los datos base de data.js?")) return;
    localStorage.removeItem(STORAGE_KEY);
    hasLocalChanges = false;
    state = JSON.parse(JSON.stringify(window.AUDI_DATA));
    updateLocalChangeUI();
    renderAll();
    showToast("Datos restaurados desde data.js");
  });

  // Helper reutilizable para barras de filtros (elimina duplicación)
  function renderFilterPills(containerId, items, activeValue, onSelect) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.innerHTML = items
      .map(
        (val) =>
          `<button class="pill ${activeValue === val ? "active" : ""}" type="button" data-filter-val="${esc(val)}">${esc(val)}</button>`
      )
      .join("");
    wrap.onclick = (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      onSelect(btn.dataset.filterVal);
    };
  }

  // ==========================================================================
  // NAVEGACIÓN POR PESTAÑAS + ACCESIBILIDAD + SWIPE TÁCTIL
  // ==========================================================================
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  let currentTabIndex = 0;

  function activateTab(index, swipeDir = null) {
    if (index < 0 || index >= tabButtons.length) return;
    currentTabIndex = index;
    const btn = tabButtons[index];
    const target = btn.dataset.tab;
    tabButtons.forEach((b, i) => {
      const isActive = i === index;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    tabPanels.forEach((p) => {
      p.classList.remove("swipe-left", "swipe-right");
      const isMatch = p.id === `tab-${target}`;
      p.classList.toggle("active", isMatch);
      if (isMatch && swipeDir) {
        p.classList.add(swipeDir === "next" ? "swipe-left" : "swipe-right");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateTab(idx));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = (idx + 1) % tabButtons.length;
        activateTab(next);
        tabButtons[next].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (idx - 1 + tabButtons.length) % tabButtons.length;
        activateTab(prev);
        tabButtons[prev].focus();
      }
    });
  });

  // Swipe horizontal en móvil sobre <main>
  const mainEl = document.querySelector("main.container");
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;

  if (mainEl) {
    mainEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        const anyModalOpen = document.querySelector(".modal-backdrop.open");
        const inScrollable = e.target.closest(".table-wrap, .filter-pills, input, textarea, select");
        touchIgnore = Boolean(anyModalOpen || inScrollable);
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    mainEl.addEventListener(
      "touchend",
      (e) => {
        if (touchIgnore || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && currentTabIndex < tabButtons.length - 1) {
            activateTab(currentTabIndex + 1, "next");
          } else if (dx > 0 && currentTabIndex > 0) {
            activateTab(currentTabIndex - 1, "prev");
          }
        }
      },
      { passive: true }
    );
  }

  // ==========================================================================
  // LIGHTBOX DE IMÁGENES
  // ==========================================================================
  let lbItems = [];
  let lbIndex = 0;
  const lbModal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbCounter = document.getElementById("lbCounter");

  function openLightbox(items, startIndex = 0) {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    renderLightbox();
    lbModal.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function renderLightbox() {
    if (!lbItems.length) return;
    const item = lbItems[lbIndex];
    lbImg.src = safeUrl(item.src);
    lbImg.alt = item.title || "Vista ampliada";
    lbCaption.innerHTML = `<strong>${esc(item.title || "")}</strong>${item.caption ? " — " + esc(item.caption) : ""}`;
    lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  }

  function closeLightbox() {
    lbModal.classList.remove("open");
    if (!entryModal.classList.contains("open")) document.body.classList.remove("modal-open");
  }

  document.getElementById("lbPrev").addEventListener("click", () => {
    if (!lbItems.length) return;
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightbox();
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lbModal.addEventListener("click", (e) => {
    if (e.target === lbModal) closeLightbox();
  });

  // Swipe táctil en lightbox
  let lbTouchX = 0;
  lbModal.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) lbTouchX = e.touches[0].clientX;
    },
    { passive: true }
  );
  lbModal.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1 || !lbItems.length) return;
      const dx = e.changedTouches[0].clientX - lbTouchX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) document.getElementById("lbNext").click();
        else document.getElementById("lbPrev").click();
      }
    },
    { passive: true }
  );

  function imgMeta(src) {
    const found = (state.gallery || []).find((g) => g.src === src);
    return found || { src, title: String(src).split("/").pop(), caption: "" };
  }

  // ==========================================================================
  // RENDER: DASHBOARD
  // ==========================================================================
  document.getElementById("btnCopyVin").addEventListener("click", () => {
    copyText(state.vehicle.vin, "Bastidor VIN copiado");
  });

  function renderSummary() {
    const v = state.vehicle;
    document.getElementById("vehName").textContent = v.name;
    document.getElementById("vehSub").textContent = `${v.engine} · ${v.power}`;
    document.getElementById("heroPlate").textContent = v.plate;
    document.getElementById("heroVin").textContent = v.vin;
    document.getElementById("heroKm").textContent = fmtKm(v.currentKm);

    // Badge dinámico según sistemas críticos
    const criticalCount = (state.systemsStatus || []).filter((s) => s.level === "critical").length;
    const statusBadge = document.getElementById("heroStatusBadge");
    if (criticalCount > 0) {
      statusBadge.className = "badge badge-warn";
      statusBadge.textContent = `${criticalCount} prioritario · Pre-ITV`;
    } else {
      statusBadge.className = "badge badge-ok";
      statusBadge.textContent = "Sistemas al día";
    }

    // Ficha técnica SIN repetir matrícula, bastidor ni motor
    const specs = [
      { label: "Año / Carrocería", value: v.year },
      { label: "Color", value: v.color },
      { label: "Conservación", value: v.garage || "—" },
      { label: "Última ITV", value: `${fmtDate(v.itvLastDate)} (${fmtKm(v.itvLastKm)})` },
      { label: "Próxima ITV", value: fmtDate(v.itvNextDate) },
      { label: "Actualizado", value: fmtDate(v.lastUpdated) }
    ];
    document.getElementById("specGrid").innerHTML = specs
      .map(
        (s) => `
      <div class="spec-item">
        <div class="spec-label">${esc(s.label)}</div>
        <div class="spec-value">${esc(s.value)}</div>
      </div>`
      )
      .join("");

    // KPIs dinámicos
    const totalSpent = (state.maintenanceLog || []).reduce((acc, x) => acc + Number(x.cost || 0), 0);
    const itvDays = daysUntil(v.itvNextDate);
    const kmDriven = Math.max(0, Number(v.currentKm) - Number(v.initialKm));
    const pendingTasks = (state.actionPlan || []).filter((a) => !a.done).length;

    const itvVal =
      itvDays == null
        ? "—"
        : itvDays <= 0
          ? `Vencida (${Math.abs(itvDays)} d)`
          : `${itvDays} días`;
    const itvAccent =
      itvDays != null && itvDays <= 0
        ? "var(--critical)"
        : itvDays != null && itvDays < 90
          ? "var(--warn)"
          : "var(--ok)";

    const kpis = [
      {
        label: "Gasto en Mantenimiento",
        value: fmtEur(totalSpent),
        foot: `${state.maintenanceLog.length} intervenciones registradas`,
        accent: "var(--accent)"
      },
      {
        label: "Recorrido Registrado",
        value: `+${kmDriven.toLocaleString("es-ES")} km`,
        foot: `Desde ${fmtKm(v.initialKm)} hasta ${fmtKm(v.currentKm)}`,
        accent: "var(--info)"
      },
      {
        label: "Vencimiento ITV",
        value: itvVal,
        foot: `Límite: ${fmtDate(v.itvNextDate)} · Sin testigo MIL`,
        accent: itvAccent
      },
      {
        label: "Plan de Acción",
        value: `${pendingTasks} / ${state.actionPlan.length}`,
        foot: pendingTasks === 0 ? "Todo completado" : "Tareas pendientes",
        accent: pendingTasks > 0 ? "var(--warn)" : "var(--ok)"
      }
    ];

    document.getElementById("kpiGrid").innerHTML = kpis
      .map(
        (k) => `
      <div class="kpi-card" style="--kpi-accent:${k.accent}">
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join("");

    // Semáforo por sistemas
    document.getElementById("systemsGrid").innerHTML = (state.systemsStatus || [])
      .map(
        (sys) => `
      <div class="card system-card">
        <div class="system-top">
          <div class="system-name">${esc(sys.name)}</div>
          <span class="badge badge-${esc(sys.level)}">${esc(sys.badge)}</span>
        </div>
        <div class="system-desc">${esc(sys.summary)}</div>
      </div>`
      )
      .join("");

    // Plan de acción
    const actionWrap = document.getElementById("actionPlanList");
    actionWrap.innerHTML = (state.actionPlan || [])
      .map((item, idx) => {
        const prioClass =
          item.priority === "Alta" ? "critical" : item.priority === "Media" ? "warn" : "neutral";
        return `
        <label class="action-item ${item.done ? "done" : ""}">
          <input type="checkbox" data-action-idx="${idx}" ${item.done ? "checked" : ""}>
          <div class="action-body">
            <div class="badge-row">
              <span class="action-title">${esc(item.title)}</span>
              <span class="badge badge-${prioClass}">Prioridad ${esc(item.priority)}</span>
            </div>
            <div class="action-detail">${esc(item.detail)}</div>
          </div>
        </label>`;
      })
      .join("");
  }

  // Delegación de eventos una sola vez para checklist
  document.getElementById("actionPlanList").addEventListener("change", (e) => {
    const chk = e.target.closest("input[data-action-idx]");
    if (!chk) return;
    const idx = Number(chk.dataset.actionIdx);
    if (state.actionPlan[idx]) {
      state.actionPlan[idx].done = chk.checked;
      saveState();
      renderSummary();
    }
  });

  // ==========================================================================
  // RENDER: HISTORIAL Y LÍNEA TEMPORAL
  // ==========================================================================
  let activeTlCat = "Todos";
  let tlQuery = "";

  function renderTimeline() {
    document.getElementById("countTimeline").textContent = state.timeline.length;

    const categories = [
      "Todos",
      "Urgente / ITV",
      "Mecánica",
      "Eléctrico / Cierres",
      "Estética / Carrocería",
      "ITV / Documentos",
      "Teorías / Sin verificar"
    ];

    renderFilterPills("timelineFilters", categories, activeTlCat, (cat) => {
      activeTlCat = cat;
      renderTimeline();
    });

    const sorted = sortByDateDesc(state.timeline);
    const q = tlQuery.trim().toLowerCase();

    const filtered = sorted.filter((ev) => {
      if (activeTlCat !== "Todos" && ev.category !== activeTlCat) return false;
      if (!q) return true;
      const haystack = `${ev.title} ${ev.description} ${ev.source} ${ev.category} ${ev.status || ""} ${(ev.tags || []).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    const listEl = document.getElementById("timelineList");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="card empty-state">No hay entradas que coincidan con ese filtro o búsqueda.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((ev) => {
        const isUnverified = ev.verified === false;
        const catBadge =
          ev.category === "Urgente / ITV"
            ? "critical"
            : ev.category === "Teorías / Sin verificar"
              ? "purple"
              : ev.category === "ITV / Documentos"
                ? "ok"
                : "info";
        const imgs = (ev.images || []).filter((p) => !isDocFile(p));
        const thumbs = imgs
          .map(
            (src, i) => `
          <button type="button" class="thumb" data-ev-id="${esc(ev.id)}" data-img-idx="${i}" aria-label="Ampliar foto">
            <img src="${esc(safeUrl(src))}" alt="${esc(ev.title)}" loading="lazy" onerror="__imgErr(this)">
          </button>`
          )
          .join("");
        const canDelete = Boolean(ev.userAdded);

        return `
        <article class="tl-card ${isUnverified ? "unverified" : ""}">
          <span class="tl-dot"></span>
          <div class="tl-top">
            <div class="tl-meta">
              <strong class="mono">${esc(fmtDate(ev.date))}</strong>
              ${ev.km ? `<span>· ${esc(fmtKm(ev.km))}</span>` : ""}
              <span>· ${esc(ev.source)}</span>
              <span class="badge badge-${catBadge}">${esc(ev.category)}</span>
              ${ev.status ? `<span class="badge badge-neutral">${esc(ev.status)}</span>` : ""}
              ${
                isUnverified
                  ? `<span class="badge badge-purple">${SVG.alert} Teoría / Sin verificar</span>`
                  : `<span class="badge badge-ok">${SVG.check} Verificado</span>`
              }
              ${ev.cost > 0 ? `<span class="badge badge-warn mono">${esc(fmtEur(ev.cost))}</span>` : ""}
            </div>
            ${
              canDelete
                ? `<button type="button" class="btn-danger-ghost" data-del-tl="${esc(ev.id)}" title="Eliminar entrada" aria-label="Eliminar entrada">${SVG.trash}</button>`
                : ""
            }
          </div>
          <h3 class="tl-title">${esc(ev.title)}</h3>
          <p class="tl-desc">${esc(ev.description)}</p>
          ${
            ev.tags && ev.tags.length
              ? `<div class="badge-row">${ev.tags.map((t) => `<span class="badge badge-neutral">#${esc(t)}</span>`).join("")}</div>`
              : ""
          }
          ${thumbs ? `<div class="thumb-row">${thumbs}</div>` : ""}
        </article>`;
      })
      .join("");
  }

  document.getElementById("timelineSearch").addEventListener("input", (e) => {
    tlQuery = e.target.value;
    renderTimeline();
  });

  document.getElementById("timelineList").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del-tl]");
    if (delBtn) {
      if (!confirm("¿Eliminar esta entrada del historial?")) return;
      state.timeline = state.timeline.filter((x) => x.id !== delBtn.dataset.delTl);
      saveState();
      renderAll();
      showToast("Entrada eliminada");
      return;
    }
    const th = e.target.closest(".thumb[data-ev-id]");
    if (th) {
      const ev = state.timeline.find((x) => x.id === th.dataset.evId);
      if (!ev || !ev.images) return;
      const imgs = ev.images.filter((p) => !isDocFile(p));
      openLightbox(imgs.map(imgMeta), Number(th.dataset.imgIdx));
    }
  });

  // ==========================================================================
  // RENDER: DOCUMENTACIÓN DESPLEGABLE, DIAGNOSIS, PIEZAS E ITV
  // ==========================================================================
  let activeDocType = "Todos";

  function renderDocuments() {
    const docs = state.documents || [];
    document.getElementById("countDocs").textContent = docs.length;

    const types = ["Todos", "Factura", "ITV", "Diagnosis", "Inspección", "Otros"];
    renderFilterPills("docFilters", types, activeDocType, (t) => {
      activeDocType = t;
      renderDocuments();
    });

    const sorted = sortByDateDesc(docs);
    const filtered = activeDocType === "Todos" ? sorted : sorted.filter((d) => d.type === activeDocType);

    const listEl = document.getElementById("docAccordionList");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="card empty-state">No hay documentos en "${esc(activeDocType)}". Pulsa "Añadir documento" para registrar uno nuevo.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((doc, idx) => {
        const icon =
          doc.type === "Factura"
            ? SVG.receipt
            : doc.type === "ITV"
              ? SVG.shield
              : doc.type === "Diagnosis"
                ? SVG.activity
                : doc.type === "Inspección"
                  ? SVG.search
                  : SVG.file;
        const typeBadge =
          doc.type === "Factura"
            ? "warn"
            : doc.type === "ITV"
              ? "ok"
              : doc.type === "Diagnosis"
                ? "critical"
                : "info";
        const files = doc.files || [];

        const filesHtml = files.length
          ? `<div class="doc-files-grid">
              ${files
                .map((f, fIdx) => {
                  const url = safeUrl(f.path);
                  const isDoc = isDocFile(url);
                  return `
                  <div class="doc-file-card">
                    ${
                      isDoc
                        ? `<a href="${esc(url)}" target="_blank" rel="noopener" class="doc-file-preview doc-file-pdf">
                            ${SVG.fileLg}
                            <span>${isPdfPath(url) ? "Documento PDF" : "Informe HTML"}</span>
                          </a>`
                        : `<button type="button" class="doc-file-preview" data-doc-id="${esc(doc.id)}" data-file-idx="${fIdx}" aria-label="Ampliar ${esc(f.label || doc.title)}">
                            <img src="${esc(url)}" alt="${esc(f.label || doc.title)}" loading="lazy" onerror="__imgErr(this)">
                          </button>`
                    }
                    <div class="doc-file-footer">
                      <span class="doc-file-label" title="${esc(f.label || url)}">${esc(f.label || url.split("/").pop())}</span>
                      <a href="${esc(url)}" target="_blank" rel="noopener" class="btn btn-xs btn-ghost" title="Abrir archivo original">${SVG.external} Abrir</a>
                    </div>
                  </div>`;
                })
                .join("")}
            </div>`
          : `<div class="empty-state">Sin archivos adjuntos todavía.</div>`;

        return `
        <details class="doc-accordion" ${idx === 0 ? "open" : ""}>
          <summary class="doc-summary">
            <div class="doc-summary-left">
              <span class="doc-chevron">${SVG.chevron}</span>
              <div class="doc-summary-text">
                <div class="doc-title-row">${icon}<span>${esc(doc.title)}</span></div>
                <div class="card-sub">
                  <span class="mono">${esc(fmtDate(doc.date))}</span>
                  ${doc.km ? ` · ${esc(fmtKm(doc.km))}` : ""}
                  ${doc.issuer ? ` · ${esc(doc.issuer)}` : ""}
                </div>
              </div>
            </div>
            <div class="badge-row">
              <span class="badge badge-${typeBadge}">${esc(doc.type)}</span>
              ${doc.cost > 0 ? `<span class="badge badge-warn mono">${esc(fmtEur(doc.cost))}</span>` : ""}
              ${doc.status ? `<span class="badge badge-neutral">${esc(doc.status)}</span>` : ""}
              <span class="badge badge-info">${files.length} archivo${files.length === 1 ? "" : "s"}</span>
              ${
                doc.userAdded
                  ? `<button type="button" class="btn-danger-ghost" data-del-doc="${esc(doc.id)}" title="Eliminar documento" aria-label="Eliminar documento">${SVG.trash}</button>`
                  : ""
              }
            </div>
          </summary>
          <div class="doc-body">
            <p class="card-text">${esc(doc.summary || "")}</p>
            ${filesHtml}
          </div>
        </details>`;
      })
      .join("");
  }

  document.getElementById("docAccordionList").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del-doc]");
    if (delBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (!confirm("¿Eliminar este documento?")) return;
      state.documents = (state.documents || []).filter((d) => d.id !== delBtn.dataset.delDoc);
      saveState();
      renderAll();
      showToast("Documento eliminado");
      return;
    }
    const preview = e.target.closest(".doc-file-preview[data-doc-id]");
    if (preview) {
      const doc = (state.documents || []).find((d) => d.id === preview.dataset.docId);
      if (!doc) return;
      const imgFiles = (doc.files || []).filter((f) => !isDocFile(f.path));
      const clickedFile = doc.files[Number(preview.dataset.fileIdx)];
      const startIdx = Math.max(0, imgFiles.findIndex((f) => f.path === clickedFile.path));
      openLightbox(
        imgFiles.map((f) => ({ src: f.path, title: doc.title, caption: f.label || "" })),
        startIdx
      );
    }
  });

  function renderDiagnosis() {
    renderDocuments();

    // Códigos Autel
    document.getElementById("dtcTableBody").innerHTML = (state.diagnosticCodes || [])
      .map(
        (d) => `
      <tr>
        <td>
          <div class="mono" style="font-weight:700;">${esc(d.code)}</div>
          <div class="mono card-sub">OBD: ${esc(d.obd)}</div>
        </td>
        <td><span class="badge badge-${esc(d.severity)}">${esc(d.status)}</span></td>
        <td>
          <strong>${esc(d.component)}</strong>
          <div class="card-sub">${esc(d.rawDetail)}</div>
        </td>
        <td class="card-text">${esc(d.explanation)}</td>
      </tr>`
      )
      .join("");

    // Referencias OEM
    document.getElementById("partsTableBody").innerHTML = (state.oemParts || [])
      .map(
        (p) => `
      <tr>
        <td><button type="button" class="copy-ref" data-ref="${esc(p.ref)}" title="Copiar referencia">${SVG.copy} ${esc(p.ref)}</button></td>
        <td><strong>${esc(p.name)}</strong><div class="card-sub">${esc(p.category)}</div></td>
        <td><span class="badge badge-${esc(p.statusType)}">${esc(p.status)}</span></td>
        <td class="card-text">${esc(p.notes)}</td>
      </tr>`
      )
      .join("");

    // Auditoría Factura Inyecar (ahora muestra también entryDate)
    const inv = state.invoiceAudit;
    const invCard = document.getElementById("invoiceAuditCard");
    if (inv) {
      invCard.innerHTML = `
        <div class="card-head">
          <div>
            <h3 class="card-title-row">${SVG.receipt} Auditoría Factura ${esc(inv.number)}</h3>
            <div class="card-sub">${esc(inv.workshop)} · Entrada ${esc(fmtDate(inv.entryDate))} · Factura ${esc(fmtDate(inv.date))} · ${esc(fmtKm(inv.km))}</div>
          </div>
          <span class="badge badge-warn mono">${esc(fmtEur(inv.total))}</span>
        </div>
        <p class="card-text">
          Base imponible: <strong>${esc(fmtEur(inv.base))}</strong> · IVA (21%): <strong>${esc(fmtEur(inv.iva))}</strong> · Garantía: <strong>${esc(inv.warranty)}</strong>
        </p>
        <ul class="card-list">
          ${inv.items.map((i) => `<li><strong>${esc(i.concept)}:</strong> ${esc(i.amount)}</li>`).join("")}
        </ul>
        <div class="callout-warn">
          <strong>Puntos a vigilar / observaciones:</strong>
          <ul>${inv.observations.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        </div>
        <div class="thumb-row" id="invThumbs">
          ${inv.images
            .map(
              (src, i) =>
                `<button type="button" class="thumb" data-inv-idx="${i}" aria-label="Ver página factura ${i + 1}"><img src="${esc(safeUrl(src))}" alt="Factura Inyecar" loading="lazy" onerror="__imgErr(this)"></button>`
            )
            .join("")}
        </div>`;
    }

    // Ficha ITV (coge siempre la ITV más reciente por fecha)
    const latestItv = sortByDateDesc(state.itvHistory || [])[0];
    const itvCard = document.getElementById("itvCard");
    if (latestItv) {
      itvCard.innerHTML = `
        <div class="card-head">
          <div>
            <h3 class="card-title-row">${SVG.shield} Última ITV — ${esc(latestItv.station)}</h3>
            <div class="card-sub">Fecha: ${esc(fmtDate(latestItv.date))} · ${esc(fmtKm(latestItv.km))} · Válida hasta ${esc(fmtDate(latestItv.validUntil))}</div>
          </div>
          <span class="badge badge-ok">${esc(latestItv.result)}</span>
        </div>
        <div class="spec-grid-3">
          <div class="spec-item"><div class="spec-label">CO Ralentí</div><div class="spec-value mono">${esc(latestItv.emissions.coIdle)}</div></div>
          <div class="spec-item"><div class="spec-label">CO Acelerado</div><div class="spec-value mono">${esc(latestItv.emissions.coFastIdle)}</div></div>
          <div class="spec-item"><div class="spec-label">Factor Lambda</div><div class="spec-value mono">${esc(latestItv.emissions.lambda)}</div></div>
        </div>
        <p class="card-text"><strong>Defectos anotados:</strong> ${esc(latestItv.defects.join(" · "))}</p>
        <div class="callout-ok">
          <strong class="badge-row">${SVG.info} Conclusión clave:</strong>
          <div style="margin-top:0.25rem;">${esc(latestItv.takeaway)}</div>
        </div>
        <div class="thumb-row">
          <button type="button" class="thumb" id="itvThumb" aria-label="Ampliar informe ITV"><img src="${esc(safeUrl(latestItv.image))}" alt="Informe ITV" loading="lazy" onerror="__imgErr(this)"></button>
        </div>`;
    }

    // Protocolo técnico
    const protoGrid = document.getElementById("protocolGrid");
    if (protoGrid && Array.isArray(state.diagnosticProtocol)) {
      protoGrid.innerHTML = state.diagnosticProtocol
        .map(
          (block) => `
        <div class="card">
          <h3 class="card-title-row" style="margin-bottom:0.65rem;">${esc(block.title)}</h3>
          <ul class="card-list" style="margin-bottom:0;">
            ${block.items.map((it) => `<li>${esc(it)}</li>`).join("")}
          </ul>
        </div>`
        )
        .join("");
    }
  }

  document.getElementById("partsTableBody").addEventListener("click", (e) => {
    const btn = e.target.closest(".copy-ref");
    if (btn) copyText(btn.dataset.ref, "Referencia copiada");
  });

  document.getElementById("invoiceAuditCard").addEventListener("click", (e) => {
    const th = e.target.closest("[data-inv-idx]");
    if (th && state.invoiceAudit) {
      openLightbox(state.invoiceAudit.images.map(imgMeta), Number(th.dataset.invIdx));
    }
  });

  document.getElementById("itvCard").addEventListener("click", (e) => {
    const th = e.target.closest("#itvThumb");
    const latestItv = sortByDateDesc(state.itvHistory || [])[0];
    if (th && latestItv) openLightbox([imgMeta(latestItv.image)], 0);
  });

  // ==========================================================================
  // RENDER: MANTENIMIENTO PREVENTIVO (KM + FECHA/MESES) Y LIBRO HISTÓRICO
  // ==========================================================================
  function evaluateMaintenanceItem(m, curKm) {
    // 1. Mantenimiento puramente por fecha (ej. ITV anual)
    if (m.byDateOnly) {
      const dueIso = m.nextDate || addMonthsIso(m.lastDate, m.intervalMonths);
      const dLeft = daysUntil(dueIso);
      const totalDays = (m.intervalMonths || 12) * 30;
      const pct = dLeft == null ? 100 : Math.min(100, Math.max(0, Math.round(((totalDays - dLeft) / totalDays) * 100)));
      if (dLeft == null) {
        return { badgeClass: "warn", statusText: "Sin fecha · Revisar", pct: 100, fillColor: "var(--warn)", remainingText: `Periodicidad: cada ${m.intervalMonths} meses` };
      }
      if (dLeft <= 0) {
        return { badgeClass: "critical", statusText: `Vencido hace ${Math.abs(dLeft)} días`, pct: 100, fillColor: "var(--critical)", remainingText: `Último: ${fmtDate(m.lastDate)} · Venció el ${fmtDate(dueIso)}` };
      }
      if (dLeft <= 60) {
        return { badgeClass: "warn", statusText: `Próximo · ${dLeft} días`, pct, fillColor: "var(--warn)", remainingText: `Último: ${fmtDate(m.lastDate)} · Vence el ${fmtDate(dueIso)}` };
      }
      return { badgeClass: "ok", statusText: `Vigente · ${dLeft} días`, pct, fillColor: "var(--ok)", remainingText: `Último: ${fmtDate(m.lastDate)} · Vence el ${fmtDate(dueIso)}` };
    }

    // 2. Sin registro previo
    if (m.lastKm == null && !m.lastDate) {
      return {
        badgeClass: "warn",
        statusText: "Sin registro previo",
        pct: 100,
        fillColor: "var(--warn)",
        remainingText: `Intervalo: cada ${m.intervalKm.toLocaleString("es-ES")} km o ${m.intervalMonths} meses`
      };
    }

    // 3. Combinado por km Y por meses (lo que venza antes)
    const kmSince = m.lastKm != null ? Math.max(0, curKm - Number(m.lastKm)) : 0;
    const kmLeft = m.intervalKm ? m.intervalKm - kmSince : Infinity;
    const pctKm = m.intervalKm ? Math.min(100, Math.round((kmSince / m.intervalKm) * 100)) : 0;

    const dueIso = m.lastDate && m.intervalMonths ? addMonthsIso(m.lastDate, m.intervalMonths) : null;
    const dLeft = dueIso ? daysUntil(dueIso) : Infinity;
    const totalDays = (m.intervalMonths || 12) * 30;
    const pctDate = dueIso ? Math.min(100, Math.max(0, Math.round(((totalDays - dLeft) / totalDays) * 100))) : 0;

    const pct = Math.max(pctKm, pctDate);
    const nextKmText = m.lastKm != null && m.intervalKm ? `${(Number(m.lastKm) + m.intervalKm).toLocaleString("es-ES")} km` : "";
    const remainingText = `Último: ${fmtDate(m.lastDate)} (${fmtKm(m.lastKm)}) · Próximo: ${nextKmText}${dueIso ? ` o ${fmtDate(dueIso)}` : ""}`;

    if (kmLeft <= 0) {
      return { badgeClass: "critical", statusText: `Vencido por ${Math.abs(kmLeft).toLocaleString("es-ES")} km`, pct: 100, fillColor: "var(--critical)", remainingText };
    }
    if (dLeft <= 0) {
      return { badgeClass: "critical", statusText: `Vencido por fecha (${Math.abs(dLeft)} d)`, pct: 100, fillColor: "var(--critical)", remainingText };
    }
    if (pct >= 80 || dLeft <= 30) {
      return { badgeClass: "warn", statusText: `Próximo · ${kmLeft.toLocaleString("es-ES")} km`, pct, fillColor: "var(--warn)", remainingText };
    }
    return { badgeClass: "ok", statusText: `Al día · faltan ${kmLeft.toLocaleString("es-ES")} km`, pct, fillColor: "var(--ok)", remainingText };
  }

  function renderMaintenance() {
    const curKm = Number(state.vehicle.currentKm || 0);
    document.getElementById("inputCurrentKm").value = curKm;

    const grid = document.getElementById("maintenancePlanGrid");
    grid.innerHTML = (state.maintenancePlan || [])
      .map((m) => {
        const st = evaluateMaintenanceItem(m, curKm);
        const prioClass = m.priority === "Alta" ? "critical" : m.priority === "Media" ? "warn" : "neutral";
        return `
        <div class="card mnt-card">
          <div class="card-head" style="margin-bottom:0;">
            <div>
              <div class="system-name">${esc(m.name)}</div>
              <div class="mnt-spec">${esc(m.recommendedSpec)}</div>
            </div>
            <div class="badge-row">
              ${m.priority ? `<span class="badge badge-${prioClass}">${esc(m.priority)}</span>` : ""}
              <span class="badge badge-${st.badgeClass}">${esc(st.statusText)}</span>
            </div>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${st.pct}%;background:${st.fillColor};"></div>
          </div>
          <div class="card-sub">${esc(st.remainingText)}</div>
          <div class="card-text" style="margin-bottom:0;">${esc(m.notes)}</div>
          <div class="workshop-foot">
            <button type="button" class="btn btn-sm" data-quick-mnt="${esc(m.id)}">${SVG.check} Registrar hecho</button>
          </div>
        </div>`;
      })
      .join("");

    // Libro histórico + desglose rápido de gastos por tipo
    const sortedLog = sortByDateDesc(state.maintenanceLog || []);
    const totalCost = sortedLog.reduce((acc, x) => acc + Number(x.cost || 0), 0);
    document.getElementById("logTotalBadge").textContent = `Total invertido: ${fmtEur(totalCost)}`;

    const byType = {};
    sortedLog.forEach((item) => {
      const k = item.type || "Otros";
      byType[k] = (byType[k] || 0) + Number(item.cost || 0);
    });
    document.getElementById("spendSummary").innerHTML = Object.entries(byType)
      .map(([k, v]) => `<div class="spend-pill"><span>${esc(k)}</span><strong>${esc(fmtEur(v))}</strong></div>`)
      .join("");

    document.getElementById("maintenanceLogBody").innerHTML = sortedLog
      .map(
        (item) => `
      <tr>
        <td class="mono">${esc(fmtDate(item.date))}</td>
        <td class="mono">${esc(fmtKm(item.km))}</td>
        <td><span class="badge badge-info">${esc(item.type)}</span></td>
        <td>
          <strong>${esc(item.title)}</strong>
          ${item.notes ? `<div class="card-sub">${esc(item.notes)}</div>` : ""}
        </td>
        <td>${esc(item.workshop)}</td>
        <td class="mono" style="font-weight:700;">${esc(fmtEur(item.cost))}</td>
        <td class="col-act">
          ${
            item.userAdded
              ? `<button type="button" class="btn-danger-ghost" data-del-log="${esc(item.id)}" title="Eliminar registro" aria-label="Eliminar registro">${SVG.trash}</button>`
              : ""
          }
        </td>
      </tr>`
      )
      .join("");
  }

  document.getElementById("maintenancePlanGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-mnt]");
    if (!btn) return;
    const mnt = state.maintenancePlan.find((x) => x.id === btn.dataset.quickMnt);
    openEntryModal("maintenance", mnt);
  });

  document.getElementById("maintenanceLogBody").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-del-log]");
    if (!delBtn) return;
    if (!confirm("¿Eliminar esta intervención del libro histórico?")) return;
    state.maintenanceLog = state.maintenanceLog.filter((x) => x.id !== delBtn.dataset.delLog);
    saveState();
    renderAll();
    showToast("Intervención eliminada");
  });

  document.getElementById("btnSaveKm").addEventListener("click", () => {
    const val = Number(document.getElementById("inputCurrentKm").value);
    if (!Number.isFinite(val) || val < state.vehicle.initialKm) {
      showToast(`Introduce un kilometraje válido (>= ${fmtKm(state.vehicle.initialKm)})`);
      return;
    }
    state.vehicle.currentKm = Math.round(val);
    saveState();
    renderAll();
    showToast(`Kilometraje actualizado a ${fmtKm(state.vehicle.currentKm)}`);
  });

  // ==========================================================================
  // RENDER: TALLERES
  // ==========================================================================
  function renderWorkshops() {
    document.getElementById("countWorkshops").textContent = state.workshops.length;
    document.getElementById("workshopsGrid").innerHTML = (state.workshops || [])
      .map((w) => {
        const maps = safeUrl(w.mapsUrl);
        return `
        <div class="card workshop-card ${w.recommended ? "featured" : ""}">
          <div>
            <div class="card-head">
              <div>
                <h3 class="card-title-row">${esc(w.name)}</h3>
                <div class="card-sub">${esc(w.city)} · ${esc(w.address)}</div>
              </div>
              <div style="text-align:right;">
                <div class="workshop-rating">${esc(w.rating)}</div>
                ${w.reviews ? `<div class="card-sub">${esc(w.reviews)} reseñas</div>` : ""}
              </div>
            </div>
            <div class="badge-row" style="margin-bottom:0.55rem;">
              <span class="badge ${w.recommended ? "badge-ok" : "badge-neutral"}">${esc(w.role)}</span>
              <span class="badge badge-info">${SVG.clock} ${esc(w.hours)}</span>
            </div>
            <div class="system-name" style="font-size:0.84rem;margin-bottom:0.3rem;">${esc(w.specialty)}</div>
            <p class="system-desc">${esc(w.notes)}</p>
          </div>
          ${
            maps
              ? `<div class="workshop-foot"><a href="${esc(maps)}" target="_blank" rel="noopener" class="btn btn-sm">${SVG.map} Google Maps</a></div>`
              : `<div class="workshop-foot"><span class="badge badge-neutral">Dirección pendiente</span></div>`
          }
        </div>`;
      })
      .join("");
  }

  // ==========================================================================
  // RENDER: GALERÍA (MI AUDI A4 vs. AVERÍAS Y DIAGNÓSTICO)
  // ==========================================================================
  let activeGalleryGroup = "coche";
  let activeAlbum = "Todos";
  let currentGalleryFiltered = [];

  function renderGallery() {
    document.getElementById("countGallery").textContent = state.gallery.length;
    const cocheCount = state.gallery.filter((g) => g.group === "coche").length;
    const averiasCount = state.gallery.filter((g) => g.group !== "coche").length;

    const modeBar = document.getElementById("galleryModeBar");
    modeBar.innerHTML = `
      <button type="button" class="mode-chip ${activeGalleryGroup === "coche" ? "active" : ""}" data-group="coche">
        ${SVG.car} Galería del Coche <span class="tab-count">${cocheCount}</span>
      </button>
      <button type="button" class="mode-chip ${activeGalleryGroup === "averias" ? "active" : ""}" data-group="averias">
        ${SVG.wrench} Averías y Diagnóstico <span class="tab-count">${averiasCount}</span>
      </button>
      <button type="button" class="mode-chip ${activeGalleryGroup === "all" ? "active" : ""}" data-group="all">
        Todas <span class="tab-count">${state.gallery.length}</span>
      </button>
    `;

    const inGroup =
      activeGalleryGroup === "all"
        ? state.gallery
        : state.gallery.filter((g) => (activeGalleryGroup === "coche" ? g.group === "coche" : g.group !== "coche"));

    const albums = ["Todos", ...new Set(inGroup.map((g) => g.album))];
    renderFilterPills("galleryFilters", albums, activeAlbum, (alb) => {
      activeAlbum = alb;
      renderGallery();
    });

    currentGalleryFiltered =
      activeAlbum === "Todos" ? inGroup : inGroup.filter((g) => g.album === activeAlbum);

    document.getElementById("galleryCounter").textContent = `Mostrando ${currentGalleryFiltered.length} de ${inGroup.length} fotos`;

    document.getElementById("galleryGrid").innerHTML = currentGalleryFiltered
      .map(
        (g, idx) => `
      <button type="button" class="gallery-item" data-g-idx="${idx}">
        <div class="gallery-img-wrap">
          <img src="${esc(safeUrl(g.src))}" alt="${esc(g.title)}" loading="lazy" onerror="__imgErr(this)">
        </div>
        <div class="gallery-info">
          <div class="gallery-meta">
            <span class="badge badge-neutral">${esc(g.album)}</span>
            <span class="mono gallery-date">${esc(fmtDate(g.date))}</span>
          </div>
          <div class="gallery-title">${esc(g.title)}</div>
          <div class="gallery-caption">${esc(g.caption)}</div>
        </div>
      </button>`
      )
      .join("");
  }

  document.getElementById("galleryModeBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-chip");
    if (!btn) return;
    activeGalleryGroup = btn.dataset.group;
    activeAlbum = "Todos";
    renderGallery();
  });

  document.getElementById("galleryGrid").addEventListener("click", (e) => {
    const el = e.target.closest(".gallery-item");
    if (!el) return;
    openLightbox(currentGalleryFiltered, Number(el.dataset.gIdx));
  });

  // ==========================================================================
  // MODAL ADAPTATIVO: NUEVA ENTRADA
  // ==========================================================================
  const entryModal = document.getElementById("entryModal");
  const entryForm = document.getElementById("entryForm");
  const fMode = document.getElementById("fMode");
  const fMntPlan = document.getElementById("fMntPlan");

  function syncModalFields() {
    const mode = fMode.value;
    const titles = {
      maintenance: "Registrar mantenimiento / reparación",
      document: "Añadir documento (Factura / ITV / PDF)",
      photo: "Añadir foto a la Galería del Coche",
      timeline: "Nueva entrada en el historial"
    };
    document.getElementById("modalTitleText").textContent = titles[mode] || "Nueva entrada";

    document.getElementById("fgKm").classList.toggle("hidden", mode === "photo");
    document.getElementById("fgCost").classList.toggle("hidden", mode === "photo");
    document.getElementById("fgCategory").classList.toggle("hidden", mode !== "timeline");
    document.getElementById("fgDocType").classList.toggle("hidden", mode !== "document");
    document.getElementById("fgMntPlan").classList.toggle("hidden", mode !== "maintenance");
    document.getElementById("fgSource").classList.toggle("hidden", mode === "photo");

    const fImg = document.getElementById("fImagePath");
    const lblImg = document.getElementById("lblImagePath");
    if (mode === "photo") {
      fImg.required = true;
      fImg.placeholder = "Ej. img/coche/2026-12-20_lavado.jpg";
      lblImg.textContent = "Ruta de la foto en img/coche/ (obligatorio)";
    } else if (mode === "document") {
      fImg.required = false;
      fImg.placeholder = "Ej. docs/itv_2027.pdf, img/reparacion/factura.jpg";
      lblImg.textContent = "Ruta del PDF o foto en docs/ o img/ (varias separadas por coma)";
    } else {
      fImg.required = false;
      fImg.placeholder = "Ej. img/pendientes/mi_foto.jpg";
      lblImg.textContent = "Ruta de foto adjunta en img/ (opcional)";
    }
  }

  fMode.addEventListener("change", syncModalFields);

  function populateMntSelect() {
    fMntPlan.innerHTML =
      `<option value="">— Ninguno (solo registro) —</option>` +
      state.maintenancePlan.map((m) => `<option value="${esc(m.id)}">${esc(m.name)}</option>`).join("");
  }

  function openEntryModal(mode = "maintenance", linkedMnt = null) {
    populateMntSelect();
    fMode.value = mode;
    document.getElementById("fDate").value = localTodayIso();
    document.getElementById("fKm").value = state.vehicle.currentKm;
    document.getElementById("fCost").value = "0";
    document.getElementById("fTitle").value = linkedMnt ? linkedMnt.name : "";
    document.getElementById("fSource").value = "Nando";
    document.getElementById("fNotes").value = "";
    document.getElementById("fImagePath").value = "";
    fMntPlan.value = linkedMnt ? linkedMnt.id : "";
    syncModalFields();
    entryModal.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeEntryModal() {
    entryModal.classList.remove("open");
    if (!lbModal.classList.contains("open")) document.body.classList.remove("modal-open");
  }

  document.getElementById("btnOpenNewEntry").addEventListener("click", () => openEntryModal("timeline"));
  document.getElementById("btnAddMaintenanceLog").addEventListener("click", () => openEntryModal("maintenance"));
  document.getElementById("btnAddDocument").addEventListener("click", () => openEntryModal("document"));
  document.getElementById("btnAddPhoto").addEventListener("click", () => openEntryModal("photo"));
  document.getElementById("btnCloseModal").addEventListener("click", closeEntryModal);
  document.getElementById("btnCancelModal").addEventListener("click", closeEntryModal);
  entryModal.addEventListener("click", (e) => {
    if (e.target === entryModal) closeEntryModal();
  });

  // Atajos de teclado globales (Escape cierra cualquier modal abierto)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lbModal.classList.contains("open")) closeLightbox();
      else if (entryModal.classList.contains("open")) closeEntryModal();
      return;
    }
    if (!lbModal.classList.contains("open")) return;
    if (e.key === "ArrowLeft") document.getElementById("lbPrev").click();
    if (e.key === "ArrowRight") document.getElementById("lbNext").click();
  });

  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const mode = fMode.value;
    const date = document.getElementById("fDate").value || localTodayIso();
    const kmRaw = Number(document.getElementById("fKm").value);
    const km = Number.isFinite(kmRaw) && kmRaw > 0 ? Math.round(kmRaw) : state.vehicle.currentKm;
    const costRaw = Number(document.getElementById("fCost").value);
    const cost = Number.isFinite(costRaw) && costRaw >= 0 ? costRaw : 0;
    const category = document.getElementById("fCategory").value;
    const docType = document.getElementById("fDocType").value;
    const mntId = mode === "maintenance" ? fMntPlan.value : "";
    const title = document.getElementById("fTitle").value.trim();
    const source = document.getElementById("fSource").value.trim() || "Nando";
    const notes = document.getElementById("fNotes").value.trim();
    const imgPath = document.getElementById("fImagePath").value.trim();

    if (!title) return;

    const allPaths = imgPath
      ? imgPath.split(",").map((s) => safeUrl(s)).filter(Boolean)
      : [];
    const imageOnlyPaths = allPaths.filter((p) => !isDocFile(p));

    if (mode === "photo" && !imageOnlyPaths.length) {
      showToast("Indica una ruta de imagen válida (ej. img/coche/foto.jpg)");
      return;
    }

    if (mode !== "photo" && km > state.vehicle.currentKm) {
      state.vehicle.currentKm = km;
    }

    const uid = String(Date.now());

    if (mode !== "photo") {
      const isVerified = mode === "timeline" ? category !== "Teorías / Sin verificar" : true;
      state.timeline.push({
        id: "tl-" + uid,
        userAdded: true,
        date,
        km,
        category: mode === "maintenance" ? "Mecánica" : mode === "document" ? "ITV / Documentos" : category,
        verified: isVerified,
        source,
        status: mode === "maintenance" ? "Resuelto" : mode === "document" ? "Documentado" : "Registrado",
        cost,
        title,
        description: notes || "Entrada registrada manualmente en el expediente.",
        tags: [mode === "maintenance" ? "Mantenimiento" : mode === "document" ? docType : category],
        images: imageOnlyPaths
      });
    }

    if (mode === "document") {
      if (!Array.isArray(state.documents)) state.documents = [];
      state.documents.unshift({
        id: "doc-" + uid,
        userAdded: true,
        type: docType,
        date,
        km,
        title,
        issuer: source,
        cost,
        status: "Archivado",
        summary: notes || "Documento añadido manualmente.",
        files: allPaths.map((p, i) => ({ path: p, label: `Archivo ${i + 1} (${p.split("/").pop()})` }))
      });
    }

    if (mode === "maintenance" || mntId || (mode === "document" && cost > 0)) {
      state.maintenanceLog.push({
        id: "log-" + uid,
        userAdded: true,
        date,
        km,
        type: mode === "document" ? docType : mntId ? "Mantenimiento" : "Intervención",
        title,
        workshop: source,
        cost,
        notes
      });
    }

    if (mntId) {
      const targetMnt = state.maintenancePlan.find((m) => m.id === mntId);
      if (targetMnt) {
        targetMnt.lastKm = km;
        targetMnt.lastDate = date;
        if (targetMnt.byDateOnly && targetMnt.intervalMonths) {
          targetMnt.nextDate = addMonthsIso(date, targetMnt.intervalMonths);
          if (targetMnt.id === "mnt-itv") {
            state.vehicle.itvLastDate = date;
            state.vehicle.itvLastKm = km;
            state.vehicle.itvNextDate = targetMnt.nextDate;
          }
        }
      }
    }

    imageOnlyPaths.forEach((p) => {
      if (!state.gallery.some((g) => g.src === p)) {
        const isCarPhoto = mode === "photo";
        state.gallery.unshift({
          src: p,
          group: isCarPhoto ? "coche" : "averias",
          album: isCarPhoto ? "Exterior e Interior" : mode === "document" ? "ITV y Documentos" : "Testigos y Pendientes",
          date,
          title,
          caption: notes || `Añadido el ${fmtDate(date)}`
        });
      }
    });

    saveState();
    renderAll();
    closeEntryModal();
    showToast("Entrada guardada (pulsa Exportar cuando quieras subirla a GitHub)");
  });

  // ==========================================================================
  // EXPORTAR DATA.JS PARA GITHUB
  // ==========================================================================
  document.getElementById("btnExportData").addEventListener("click", () => {
    const content =
      `// ============================================================================\n` +
      `// DOSSIER VIVO — AUDI A4 B7 1.6 ALZ (2927 DKR)\n` +
      `// Exportado el ${localTodayIso()}\n` +
      `// Sustituye tu archivo data.js local con este archivo para hacer git commit.\n` +
      `// ============================================================================\n\n` +
      `window.AUDI_DATA = ${JSON.stringify(state, null, 2)};\n`;

    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("data.js exportado · Listo para tu repositorio GitHub");
  });

  // ==========================================================================
  // RENDER GLOBAL & SERVICE WORKER
  // ==========================================================================
  function renderAll() {
    updateLocalChangeUI();
    renderSummary();
    renderTimeline();
    renderDiagnosis();
    renderMaintenance();
    renderWorkshops();
    renderGallery();
  }

  renderAll();

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("Service Worker no registrado:", err);
      });
    });
  }
})();
