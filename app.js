// ============================================================================
// APP.JS — Lógica interactiva del Dossier Vivo Audi A4 B7 (2927 DKR)
// Persistencia local con localStorage + Exportación directa a data.js (GitHub)
// ============================================================================

(function () {
  const STORAGE_KEY = "audi_a4_2927dkr_state_v3";

  // Cargar estado: mezcla data.js base con cambios guardados en localStorage
  function loadState() {
    const base = JSON.parse(JSON.stringify(window.AUDI_DATA));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return base;
      const parsed = JSON.parse(saved);
      // Validar estructura mínima
      if (parsed && parsed.vehicle && Array.isArray(parsed.timeline)) {
        if (!Array.isArray(parsed.documents)) {
          parsed.documents = base.documents || [];
        }
        if (!Array.isArray(parsed.diagnosticProtocol)) {
          parsed.diagnosticProtocol = base.diagnosticProtocol || [];
        }
        return parsed;
      }
    } catch (e) {
      console.warn("No se pudo leer localStorage, usando data.js base.", e);
    }
    return base;
  }

  let state = loadState();

  function saveState() {
    state.vehicle.lastUpdated = new Date().toISOString().slice(0, 10);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Error guardando en localStorage:", e);
    }
  }

  // Iconos SVG minimalistas estilo Lucide (sin emojis)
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
    info: `<svg class="ico ico-xs" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  };

  // Utilidades
  const fmtKm = (n) => (n != null && n !== "" ? Number(n).toLocaleString("es-ES") + " km" : "—");
  const fmtEur = (n) => Number(n || 0).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  const fmtDate = (iso) => {
    if (!iso) return "Sin registro";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function daysUntil(isoDate) {
    const target = new Date(isoDate + "T00:00:00");
    const now = new Date();
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  }

  // ==========================================================================
  // NAVEGACIÓN POR PESTAÑAS + SWIPE TÁCTIL (ESTILO APP NATIVA)
  // ==========================================================================
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  let currentTabIndex = 0;

  function activateTab(index, swipeDir = null) {
    if (index < 0 || index >= tabButtons.length) return;
    currentTabIndex = index;
    const btn = tabButtons[index];
    const target = btn.dataset.tab;
    tabButtons.forEach((b, i) => b.classList.toggle("active", i === index));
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
  });

  // Swipe horizontal en móvil sobre el contenido principal
  const mainEl = document.querySelector("main.container");
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;

  if (mainEl) {
    mainEl.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      // Ignorar si hay modal/lightbox abierto o si el gesto empieza en tabla/filtros con scroll horizontal
      const anyModalOpen = document.querySelector(".modal-backdrop.open");
      const inScrollable = e.target.closest(".table-wrap, .filter-pills, input, textarea, select");
      touchIgnore = Boolean(anyModalOpen || inScrollable);
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    mainEl.addEventListener("touchend", (e) => {
      if (touchIgnore || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      // Umbral claro horizontal para no dispararse al hacer scroll vertical
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentTabIndex < tabButtons.length - 1) {
          activateTab(currentTabIndex + 1, "next");
        } else if (dx > 0 && currentTabIndex > 0) {
          activateTab(currentTabIndex - 1, "prev");
        }
      }
    }, { passive: true });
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
    lbItems = items;
    lbIndex = startIndex;
    renderLightbox();
    lbModal.classList.add("open");
  }

  function renderLightbox() {
    if (!lbItems.length) return;
    const item = lbItems[lbIndex];
    lbImg.src = item.src;
    lbCaption.innerHTML = `<strong>${item.title || ""}</strong>${item.caption ? " — " + item.caption : ""}`;
    lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  }

  function closeLightbox() {
    lbModal.classList.remove("open");
  }

  document.getElementById("lbPrev").addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightbox();
  });
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  lbModal.addEventListener("click", (e) => {
    if (e.target === lbModal) closeLightbox();
  });

  // Swipe táctil también dentro del lightbox de fotos
  let lbTouchX = 0;
  lbModal.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) lbTouchX = e.touches[0].clientX;
  }, { passive: true });
  lbModal.addEventListener("touchend", (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) document.getElementById("lbNext").click();
      else document.getElementById("lbPrev").click();
    }
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (!lbModal.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") document.getElementById("lbPrev").click();
    if (e.key === "ArrowRight") document.getElementById("lbNext").click();
  });

  // Helper para buscar metadatos de una foto en gallery
  function imgMeta(src) {
    const found = state.gallery.find((g) => g.src === src);
    return found || { src, title: src.split("/").pop(), caption: "" };
  }

  // ==========================================================================
  // RENDER: DASHBOARD
  // ==========================================================================
  function renderSummary() {
    const v = state.vehicle;
    const headerKm = document.getElementById("headerKm");
    if (headerKm) headerKm.textContent = fmtKm(v.currentKm);
    document.getElementById("vehName").textContent = v.name;
    document.getElementById("vehSub").textContent = `${v.engine} · ${v.power} · ${v.year}`;
    const heroPlate = document.getElementById("heroPlate");
    const heroVin = document.getElementById("heroVin");
    const heroKm = document.getElementById("heroKm");
    if (heroPlate) heroPlate.textContent = v.plate;
    if (heroVin) heroVin.textContent = v.vin;
    if (heroKm) heroKm.textContent = fmtKm(v.currentKm);

    // Ficha técnica
    const specs = [
      { label: "Matrícula", value: v.plate, mono: true },
      { label: "Bastidor (VIN)", value: v.vin, mono: true },
      { label: "Motorización", value: `${v.engine} (${v.power})` },
      { label: "Conservación", value: v.garage || v.color },
      { label: "Última ITV", value: `${fmtDate(v.itvLastDate)} (${fmtKm(v.itvLastKm)})` },
      { label: "Próxima ITV", value: fmtDate(v.itvNextDate) }
    ];
    document.getElementById("specGrid").innerHTML = specs.map((s) => `
      <div class="spec-item">
        <div class="spec-label">${s.label}</div>
        <div class="spec-value ${s.mono ? "mono" : ""}">${s.value}</div>
      </div>
    `).join("");

    // KPIs dinámicos
    const totalSpent = state.maintenanceLog.reduce((acc, x) => acc + Number(x.cost || 0), 0);
    const itvDays = daysUntil(v.itvNextDate);
    const kmDriven = v.currentKm - v.initialKm;
    const pendingTasks = state.actionPlan.filter((a) => !a.done).length;

    const kpis = [
      {
        label: "Gasto en Mantenimiento",
        value: fmtEur(totalSpent),
        foot: `${state.maintenanceLog.length} intervenciones registradas`,
        accent: "var(--accent)"
      },
      {
        label: "Kilometraje Actual",
        value: fmtKm(v.currentKm),
        foot: `+${kmDriven.toLocaleString("es-ES")} km desde recepción (${fmtKm(v.initialKm)})`,
        accent: "var(--info)"
      },
      {
        label: "Vencimiento ITV",
        value: `${itvDays} días`,
        foot: `Límite: ${fmtDate(v.itvNextDate)} · Resolver MIL 16804:007`,
        accent: itvDays < 90 ? "var(--warn)" : "var(--ok)"
      },
      {
        label: "Tareas Pendientes",
        value: `${pendingTasks} / ${state.actionPlan.length}`,
        foot: "Plan de acción inmediato + mantenimiento",
        accent: pendingTasks > 0 ? "var(--warn)" : "var(--ok)"
      }
    ];

    document.getElementById("kpiGrid").innerHTML = kpis.map((k) => `
      <div class="kpi-card" style="--kpi-accent:${k.accent}">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.value}</div>
        <div class="kpi-foot">${k.foot}</div>
      </div>
    `).join("");

    // Semáforo de sistemas
    document.getElementById("systemsGrid").innerHTML = state.systemsStatus.map((sys) => `
      <div class="card system-card">
        <div class="system-top">
          <div class="system-name">${sys.name}</div>
          <span class="badge badge-${sys.level}">${sys.badge}</span>
        </div>
        <div class="system-desc">${sys.summary}</div>
      </div>
    `).join("");

    // Plan de acción interactivo
    const actionWrap = document.getElementById("actionPlanList");
    actionWrap.innerHTML = state.actionPlan.map((item, idx) => {
      const prioClass = item.priority === "Alta" ? "critical" : item.priority === "Media" ? "warn" : "neutral";
      return `
        <label class="action-item ${item.done ? "done" : ""}">
          <input type="checkbox" data-action-idx="${idx}" ${item.done ? "checked" : ""}>
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <span class="action-title">${item.title}</span>
              <span class="badge badge-${prioClass}">Prioridad ${item.priority}</span>
            </div>
            <div class="action-detail">${item.detail}</div>
          </div>
        </label>
      `;
    }).join("");

    actionWrap.querySelectorAll("input[type='checkbox']").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.actionIdx);
        state.actionPlan[idx].done = e.target.checked;
        saveState();
        renderSummary();
      });
    });
  }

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

    const filterWrap = document.getElementById("timelineFilters");
    filterWrap.innerHTML = categories.map((cat) => `
      <button class="pill ${activeTlCat === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>
    `).join("");

    filterWrap.querySelectorAll(".pill").forEach((p) => {
      p.addEventListener("click", () => {
        activeTlCat = p.dataset.cat;
        renderTimeline();
      });
    });

    // Orden cronológico inverso (lo más reciente arriba)
    const sorted = [...state.timeline].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const q = tlQuery.trim().toLowerCase();

    const filtered = sorted.filter((ev) => {
      if (activeTlCat !== "Todos" && ev.category !== activeTlCat) return false;
      if (!q) return true;
      const haystack = `${ev.title} ${ev.description} ${ev.source} ${ev.category} ${(ev.tags || []).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    const listEl = document.getElementById("timelineList");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="card" style="color:var(--text-muted);">No hay entradas que coincidan con ese filtro o búsqueda.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((ev) => {
      const isUnverified = ev.verified === false;
      const catBadge = ev.category === "Urgente / ITV" ? "critical" :
                       ev.category === "Teorías / Sin verificar" ? "purple" :
                       ev.category === "ITV / Documentos" ? "ok" : "info";
      const thumbs = (ev.images || []).map((src, i) => `
        <div class="thumb" data-ev-id="${ev.id}" data-img-idx="${i}">
          <img src="${src}" alt="${ev.title}" loading="lazy">
        </div>
      `).join("");

      return `
        <article class="tl-card ${isUnverified ? "unverified" : ""}">
          <span class="tl-dot"></span>
          <div class="tl-meta">
            <strong class="mono">${fmtDate(ev.date)}</strong>
            ${ev.km ? `<span>· ${fmtKm(ev.km)}</span>` : ""}
            <span>· ${ev.source}</span>
            <span class="badge badge-${catBadge}">${ev.category}</span>
            ${isUnverified ? `<span class="badge badge-purple">${SVG.alert} Teoría / Sin verificar</span>` : `<span class="badge badge-ok">${SVG.check} Verificado</span>`}
            ${ev.cost > 0 ? `<span class="badge badge-warn">${fmtEur(ev.cost)}</span>` : ""}
          </div>
          <h3 class="tl-title">${ev.title}</h3>
          <p class="tl-desc">${ev.description}</p>
          ${ev.tags && ev.tags.length ? `<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">${ev.tags.map(t => `<span class="badge badge-neutral">#${t}</span>`).join("")}</div>` : ""}
          ${thumbs ? `<div class="thumb-row">${thumbs}</div>` : ""}
        </article>
      `;
    }).join("");

    // Lightbox en miniaturas del timeline
    listEl.querySelectorAll(".thumb").forEach((th) => {
      th.addEventListener("click", () => {
        const ev = state.timeline.find((x) => x.id === th.dataset.evId);
        if (!ev || !ev.images) return;
        const items = ev.images.map(imgMeta);
        openLightbox(items, Number(th.dataset.imgIdx));
      });
    });
  }

  document.getElementById("timelineSearch").addEventListener("input", (e) => {
    tlQuery = e.target.value;
    renderTimeline();
  });

  // ==========================================================================
  // RENDER: ARCHIVO DE DOCUMENTACIÓN DESPLEGABLE (FACTURAS, ITVs, PDFs)
  // ==========================================================================
  let activeDocType = "Todos";

  function renderDocuments() {
    const docs = state.documents || [];
    document.getElementById("countDocs").textContent = docs.length;

    const types = ["Todos", "Factura", "ITV", "Diagnosis", "Inspección", "Otros"];
    const filterWrap = document.getElementById("docFilters");
    filterWrap.innerHTML = types.map((t) => `
      <button class="pill ${activeDocType === t ? "active" : ""}" data-doc-type="${t}">${t}</button>
    `).join("");

    filterWrap.querySelectorAll(".pill").forEach((p) => {
      p.addEventListener("click", () => {
        activeDocType = p.dataset.docType;
        renderDocuments();
      });
    });

    const sorted = [...docs].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const filtered = activeDocType === "Todos"
      ? sorted
      : sorted.filter((d) => d.type === activeDocType);

    const listEl = document.getElementById("docAccordionList");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="card" style="color:var(--text-muted);">No hay documentos en la categoría "${activeDocType}". Pulsa "+ Añadir documento" para registrar uno nuevo.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((doc, idx) => {
      const icon = doc.type === "Factura" ? SVG.receipt :
                   doc.type === "ITV" ? SVG.shield :
                   doc.type === "Diagnosis" ? SVG.activity :
                   doc.type === "Inspección" ? SVG.search : SVG.file;
      const typeBadge = doc.type === "Factura" ? "warn" :
                        doc.type === "ITV" ? "ok" :
                        doc.type === "Diagnosis" ? "critical" : "info";
      const files = doc.files || [];

      const filesHtml = files.length ? `
        <div class="doc-files-grid">
          ${files.map((f, fIdx) => {
            const isPdf = /\.pdf(\?|$)/i.test(f.path);
            const isHtml = /\.html?(\?|$)/i.test(f.path);
            const isDocFile = isPdf || isHtml;
            return `
              <div class="doc-file-card">
                ${isDocFile ? `
                  <a href="${f.path}" target="_blank" rel="noopener" class="doc-file-preview doc-file-pdf">
                    ${SVG.fileLg}
                    <span>${isPdf ? "Documento PDF" : "Informe HTML"}</span>
                  </a>
                ` : `
                  <div class="doc-file-preview" data-doc-id="${doc.id}" data-file-idx="${fIdx}">
                    <img src="${f.path}" alt="${f.label || doc.title}" loading="lazy">
                  </div>
                `}
                <div class="doc-file-footer">
                  <span style="color:#cbd5e1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f.label || f.path}">${f.label || f.path.split("/").pop()}</span>
                  <a href="${f.path}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost" style="padding:0.2rem 0.45rem;min-height:28px;font-size:0.72rem;" title="Abrir archivo original">${SVG.external} Abrir</a>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.6rem;">Sin archivos adjuntos todavía.</div>`;

      return `
        <details class="doc-accordion" ${idx === 0 ? "open" : ""}>
          <summary class="doc-summary">
            <div class="doc-summary-left">
              <span class="doc-chevron">${SVG.chevron}</span>
              <div>
                <div style="font-weight:700;font-size:0.94rem;display:flex;align-items:center;gap:0.45rem;">${icon}<span>${doc.title}</span></div>
                <div style="font-size:0.79rem;color:var(--text-muted);margin-top:0.15rem;">
                  <span class="mono">${fmtDate(doc.date)}</span>
                  ${doc.km ? ` · ${fmtKm(doc.km)}` : ""}
                  ${doc.issuer ? ` · ${doc.issuer}` : ""}
                </div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
              <span class="badge badge-${typeBadge}">${doc.type}</span>
              ${doc.cost > 0 ? `<span class="badge badge-warn mono">${fmtEur(doc.cost)}</span>` : ""}
              ${doc.status ? `<span class="badge badge-neutral">${doc.status}</span>` : ""}
              <span class="badge badge-info">${files.length} archivo${files.length === 1 ? "" : "s"}</span>
            </div>
          </summary>
          <div class="doc-body">
            <p style="font-size:0.85rem;color:#cbd5e1;margin-top:0.85rem;">${doc.summary || ""}</p>
            ${filesHtml}
          </div>
        </details>
      `;
    }).join("");

    // Lightbox al hacer clic en previsualizaciones de imagen de documentos
    listEl.querySelectorAll(".doc-file-preview[data-doc-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const doc = (state.documents || []).find((d) => d.id === el.dataset.docId);
        if (!doc) return;
        const imgFiles = (doc.files || []).filter((f) => !/\.pdf(\?|$)/i.test(f.path));
        const clickedFile = doc.files[Number(el.dataset.fileIdx)];
        const startIdx = Math.max(0, imgFiles.findIndex((f) => f.path === clickedFile.path));
        openLightbox(imgFiles.map((f) => ({ src: f.path, title: doc.title, caption: f.label || "" })), startIdx);
      });
    });
  }

  // ==========================================================================
  // RENDER: DIAGNOSIS, PIEZAS, FACTURA E ITV
  // ==========================================================================
  function renderDiagnosis() {
    renderDocuments();
    // Códigos Autel
    document.getElementById("dtcTableBody").innerHTML = state.diagnosticCodes.map((d) => `
      <tr>
        <td>
          <div class="mono" style="font-weight:700;">${d.code}</div>
          <div class="mono" style="font-size:0.76rem;color:var(--text-muted);">OBD: ${d.obd}</div>
        </td>
        <td><span class="badge badge-${d.severity}">${d.status}</span></td>
        <td>
          <strong>${d.component}</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.15rem;">${d.rawDetail}</div>
        </td>
        <td style="color:#cbd5e1;">${d.explanation}</td>
      </tr>
    `).join("");

    // Referencias OEM
    const partsBody = document.getElementById("partsTableBody");
    partsBody.innerHTML = state.oemParts.map((p) => `
      <tr>
        <td><button class="copy-ref" data-ref="${p.ref}" title="Copiar referencia">${SVG.copy} ${p.ref}</button></td>
        <td><strong>${p.name}</strong><div style="font-size:0.76rem;color:var(--text-muted);">${p.category}</div></td>
        <td><span class="badge badge-${p.statusType}">${p.status}</span></td>
        <td style="color:#cbd5e1;">${p.notes}</td>
      </tr>
    `).join("");

    partsBody.querySelectorAll(".copy-ref").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ref = btn.dataset.ref;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(ref).then(() => showToast(`Referencia copiada: ${ref}`));
        } else {
          showToast(`Referencia: ${ref}`);
        }
      });
    });

    // Auditoría Factura Inyecar
    const inv = state.invoiceAudit;
    const invCard = document.getElementById("invoiceAuditCard");
    invCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.75rem;">
        <div>
          <h3 style="font-size:1.02rem;display:flex;align-items:center;gap:0.45rem;">${SVG.receipt} Auditoría Factura ${inv.number}</h3>
          <div style="font-size:0.8rem;color:var(--text-muted);">${inv.workshop} · ${fmtDate(inv.date)} · ${fmtKm(inv.km)}</div>
        </div>
        <span class="badge badge-warn" style="font-size:0.88rem;">${fmtEur(inv.total)}</span>
      </div>
      <div style="font-size:0.83rem;color:#cbd5e1;margin-bottom:0.75rem;">
        Base imponible: <strong>${fmtEur(inv.base)}</strong> · IVA (21%): <strong>${fmtEur(inv.iva)}</strong> · Garantía: <strong>${inv.warranty}</strong>
      </div>
      <ul style="padding-left:1.15rem;font-size:0.84rem;color:#cbd5e1;display:flex;flex-direction:column;gap:0.35rem;margin-bottom:0.85rem;">
        ${inv.items.map(i => `<li><strong>${i.concept}:</strong> ${i.amount}</li>`).join("")}
      </ul>
      <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.28);border-radius:8px;padding:0.75rem;font-size:0.81rem;color:#fde68a;">
        <strong>Puntos a vigilar / observaciones:</strong>
        <ul style="padding-left:1.1rem;margin-top:0.35rem;display:flex;flex-direction:column;gap:0.25rem;">
          ${inv.observations.map(o => `<li>${o}</li>`).join("")}
        </ul>
      </div>
      <div class="thumb-row" id="invThumbs">
        ${inv.images.map((src, i) => `<div class="thumb" data-idx="${i}"><img src="${src}" alt="Factura Inyecar"></div>`).join("")}
      </div>
    `;
    invCard.querySelectorAll("#invThumbs .thumb").forEach((t) => {
      t.addEventListener("click", () => openLightbox(inv.images.map(imgMeta), Number(t.dataset.idx)));
    });

    // Ficha ITV
    const itv = state.itvHistory[0];
    const itvCard = document.getElementById("itvCard");
    itvCard.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;margin-bottom:0.75rem;">
        <div>
          <h3 style="font-size:1.02rem;display:flex;align-items:center;gap:0.45rem;">${SVG.shield} Última ITV — ${itv.station}</h3>
          <div style="font-size:0.8rem;color:var(--text-muted);">Fecha: ${fmtDate(itv.date)} · ${fmtKm(itv.km)} · Válida hasta ${fmtDate(itv.validUntil)}</div>
        </div>
        <span class="badge badge-ok">${itv.result}</span>
      </div>
      <div class="spec-grid" style="margin-bottom:0.85rem;">
        <div class="spec-item"><div class="spec-label">CO Ralentí</div><div class="spec-value mono">${itv.emissions.coIdle}</div></div>
        <div class="spec-item"><div class="spec-label">CO Acelerado</div><div class="spec-value mono">${itv.emissions.coFastIdle}</div></div>
        <div class="spec-item"><div class="spec-label">Factor Lambda</div><div class="spec-value mono">${itv.emissions.lambda}</div></div>
      </div>
      <div style="font-size:0.83rem;color:#cbd5e1;margin-bottom:0.7rem;">
        <strong>Defectos anotados:</strong> ${itv.defects.join(" · ")}
      </div>
      <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:8px;padding:0.75rem;font-size:0.82rem;color:#a7f3d0;">
        <strong style="display:inline-flex;align-items:center;gap:0.35rem;">${SVG.info} Conclusión clave:</strong> ${itv.takeaway}
      </div>
      <div class="thumb-row">
        <div class="thumb" id="itvThumb"><img src="${itv.image}" alt="Informe ITV Mijas"></div>
      </div>
    `;
    document.getElementById("itvThumb").addEventListener("click", () => openLightbox([imgMeta(itv.image)], 0));

    // Protocolo técnico de comprobaciones
    const protoGrid = document.getElementById("protocolGrid");
    if (protoGrid && Array.isArray(state.diagnosticProtocol)) {
      protoGrid.innerHTML = state.diagnosticProtocol.map((block) => `
        <div class="card">
          <h3 style="font-size:0.98rem;margin-bottom:0.65rem;">${block.title}</h3>
          <ul style="padding-left:1.15rem;font-size:0.84rem;color:#cbd5e1;display:flex;flex-direction:column;gap:0.45rem;">
            ${block.items.map((it) => `<li>${it}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    }
  }

  // ==========================================================================
  // RENDER: MANTENIMIENTO PREVENTIVO Y LIBRO HISTÓRICO
  // ==========================================================================
  function renderMaintenance() {
    const curKm = Number(state.vehicle.currentKm || 0);
    document.getElementById("inputCurrentKm").value = curKm;

    const grid = document.getElementById("maintenancePlanGrid");
    grid.innerHTML = state.maintenancePlan.map((m) => {
      let badgeClass = "warn";
      let statusText = "Sin fecha previa · Revisar";
      let pct = 100;
      let fillColor = "var(--warn)";
      let remainingText = `Intervalo: cada ${m.intervalKm.toLocaleString("es-ES")} km o ${m.intervalMonths} meses`;

      if (m.lastKm != null) {
        const kmSince = Math.max(0, curKm - Number(m.lastKm));
        const kmLeft = m.intervalKm - kmSince;
        pct = Math.min(100, Math.round((kmSince / m.intervalKm) * 100));

        if (kmLeft <= 0) {
          badgeClass = "critical";
          statusText = `Vencido por ${Math.abs(kmLeft).toLocaleString("es-ES")} km`;
          fillColor = "var(--critical)";
        } else if (pct >= 80) {
          badgeClass = "warn";
          statusText = `Próximo · Faltan ${kmLeft.toLocaleString("es-ES")} km`;
          fillColor = "var(--warn)";
        } else {
          badgeClass = "ok";
          statusText = `Al día · Faltan ${kmLeft.toLocaleString("es-ES")} km`;
          fillColor = "var(--ok)";
        }
        remainingText = `Último: ${fmtDate(m.lastDate)} (${fmtKm(m.lastKm)}) · Próximo a los ${(Number(m.lastKm) + m.intervalKm).toLocaleString("es-ES")} km`;
      }

      return `
        <div class="card mnt-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
            <div>
              <div style="font-weight:700;font-size:0.96rem;">${m.name}</div>
              <div style="font-size:0.78rem;color:var(--info);margin-top:0.15rem;">${m.recommendedSpec}</div>
            </div>
            <span class="badge badge-${badgeClass}">${statusText}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${fillColor};"></div>
          </div>
          <div style="font-size:0.79rem;color:var(--text-muted);">${remainingText}</div>
          <div style="font-size:0.81rem;color:#cbd5e1;">${m.notes}</div>
          <div style="display:flex;justify-content:flex-end;margin-top:0.2rem;">
            <button class="btn btn-sm" data-quick-mnt="${m.id}">${SVG.check} Registrar hecho</button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-quick-mnt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mnt = state.maintenancePlan.find((x) => x.id === btn.dataset.quickMnt);
        openEntryModal("maintenance", mnt);
      });
    });

    // Libro histórico
    const sortedLog = [...state.maintenanceLog].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const totalCost = sortedLog.reduce((acc, x) => acc + Number(x.cost || 0), 0);
    document.getElementById("logTotalBadge").textContent = `Total invertido: ${fmtEur(totalCost)}`;

    document.getElementById("maintenanceLogBody").innerHTML = sortedLog.map((item) => `
      <tr>
        <td class="mono">${fmtDate(item.date)}</td>
        <td class="mono">${fmtKm(item.km)}</td>
        <td><span class="badge badge-info">${item.type}</span></td>
        <td>
          <strong>${item.title}</strong>
          ${item.notes ? `<div style="font-size:0.79rem;color:var(--text-muted);margin-top:0.15rem;">${item.notes}</div>` : ""}
        </td>
        <td>${item.workshop}</td>
        <td class="mono" style="font-weight:700;">${fmtEur(item.cost)}</td>
      </tr>
    `).join("");
  }

  document.getElementById("btnSaveKm").addEventListener("click", () => {
    const val = Number(document.getElementById("inputCurrentKm").value);
    if (!val || val < 0) return;
    state.vehicle.currentKm = val;
    saveState();
    renderAll();
    showToast(`Kilometraje actualizado a ${fmtKm(val)}`);
  });

  // ==========================================================================
  // RENDER: TALLERES
  // ==========================================================================
  function renderWorkshops() {
    document.getElementById("countWorkshops").textContent = state.workshops.length;
    document.getElementById("workshopsGrid").innerHTML = state.workshops.map((w) => `
      <div class="card workshop-card ${w.recommended ? "featured" : ""}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
            <div>
              <h3 style="font-size:1.05rem;">${w.name}</h3>
              <div style="font-size:0.81rem;color:var(--text-muted);">${w.city} · ${w.address}</div>
            </div>
            <div style="text-align:right;">
              <div class="workshop-rating">${w.rating}</div>
              ${w.reviews ? `<div style="font-size:0.74rem;color:var(--text-muted);">${w.reviews} reseñas</div>` : ""}
            </div>
          </div>
          <div style="margin:0.6rem 0;display:flex;flex-wrap:wrap;gap:0.4rem;">
            <span class="badge ${w.recommended ? "badge-ok" : "badge-neutral"}">${w.role}</span>
            <span class="badge badge-info">${SVG.clock} ${w.hours}</span>
          </div>
          <div style="font-size:0.84rem;font-weight:600;margin-bottom:0.3rem;">${w.specialty}</div>
          <p style="font-size:0.83rem;color:var(--text-muted);">${w.notes}</p>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <a href="${w.mapsUrl}" target="_blank" rel="noopener" class="btn btn-sm">${SVG.map} Google Maps</a>
        </div>
      </div>
    `).join("");
  }

  // ==========================================================================
  // RENDER: GALERÍA (SEPARADA EN MI AUDI A4 vs. AVERÍAS Y DIAGNÓSTICO)
  // ==========================================================================
  let activeGalleryGroup = "coche";
  let activeAlbum = "Todos";

  function renderGallery() {
    document.getElementById("countGallery").textContent = state.gallery.length;
    const cocheCount = state.gallery.filter((g) => g.group === "coche").length;
    const averiasCount = state.gallery.filter((g) => g.group !== "coche").length;

    const modeBar = document.getElementById("galleryModeBar");
    modeBar.innerHTML = `
      <button class="mode-chip ${activeGalleryGroup === "coche" ? "active" : ""}" data-group="coche">
        <svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>
        Galería del Coche <span class="tab-count">${cocheCount}</span>
      </button>
      <button class="mode-chip ${activeGalleryGroup === "averias" ? "active" : ""}" data-group="averias">
        <svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
        Averías y Diagnóstico <span class="tab-count">${averiasCount}</span>
      </button>
      <button class="mode-chip ${activeGalleryGroup === "all" ? "active" : ""}" data-group="all">
        Todas <span class="tab-count">${state.gallery.length}</span>
      </button>
    `;

    modeBar.querySelectorAll(".mode-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGalleryGroup = btn.dataset.group;
        activeAlbum = "Todos";
        renderGallery();
      });
    });

    const inGroup = activeGalleryGroup === "all"
      ? state.gallery
      : state.gallery.filter((g) => activeGalleryGroup === "coche" ? g.group === "coche" : g.group !== "coche");

    const albums = ["Todos", ...new Set(inGroup.map((g) => g.album))];

    const filterWrap = document.getElementById("galleryFilters");
    filterWrap.innerHTML = albums.map((alb) => `
      <button class="pill ${activeAlbum === alb ? "active" : ""}" data-album="${alb}">${alb}</button>
    `).join("");

    filterWrap.querySelectorAll(".pill").forEach((p) => {
      p.addEventListener("click", () => {
        activeAlbum = p.dataset.album;
        renderGallery();
      });
    });

    const filtered = activeAlbum === "Todos"
      ? inGroup
      : inGroup.filter((g) => g.album === activeAlbum);

    document.getElementById("galleryCounter").textContent = `Mostrando ${filtered.length} de ${inGroup.length} fotos`;

    const grid = document.getElementById("galleryGrid");
    grid.innerHTML = filtered.map((g, idx) => `
      <div class="gallery-item" data-g-idx="${idx}">
        <div class="gallery-img-wrap">
          <img src="${g.src}" alt="${g.title}" loading="lazy">
        </div>
        <div class="gallery-info">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.3rem;margin-bottom:0.25rem;">
            <span class="badge badge-neutral" style="font-size:0.68rem;">${g.album}</span>
            <span class="mono" style="font-size:0.7rem;color:var(--text-dim);">${fmtDate(g.date)}</span>
          </div>
          <div class="gallery-title">${g.title}</div>
          <div class="gallery-caption">${g.caption}</div>
        </div>
      </div>
    `).join("");

    grid.querySelectorAll(".gallery-item").forEach((el) => {
      el.addEventListener("click", () => openLightbox(filtered, Number(el.dataset.gIdx)));
    });
  }

  // ==========================================================================
  // MODAL: AÑADIR NUEVA ENTRADA / MANTENIMIENTO
  // ==========================================================================
  const entryModal = document.getElementById("entryModal");
  const entryForm = document.getElementById("entryForm");
  const fMode = document.getElementById("fMode");
  const fMntPlan = document.getElementById("fMntPlan");

  function populateMntSelect() {
    fMntPlan.innerHTML = `<option value="">— Ninguno (solo registro) —</option>` +
      state.maintenancePlan.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
  }

  function openEntryModal(mode = "maintenance", linkedMnt = null) {
    populateMntSelect();
    fMode.value = mode;
    document.getElementById("fDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("fKm").value = state.vehicle.currentKm;
    document.getElementById("fCost").value = "0";
    document.getElementById("fTitle").value = linkedMnt ? linkedMnt.name : "";
    document.getElementById("fSource").value = "Nando";
    document.getElementById("fNotes").value = "";
    document.getElementById("fImagePath").value = "";
    fMntPlan.value = linkedMnt ? linkedMnt.id : "";
    entryModal.classList.add("open");
  }

  function closeEntryModal() {
    entryModal.classList.remove("open");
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

  entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const mode = fMode.value;
    const date = document.getElementById("fDate").value;
    const km = Number(document.getElementById("fKm").value) || state.vehicle.currentKm;
    const cost = Number(document.getElementById("fCost").value) || 0;
    const category = document.getElementById("fCategory").value;
    const mntId = fMntPlan.value;
    const title = document.getElementById("fTitle").value.trim();
    const source = document.getElementById("fSource").value.trim() || "Nando";
    const notes = document.getElementById("fNotes").value.trim();
    const imgPath = document.getElementById("fImagePath").value.trim();

    if (!title) return;

    // Actualizar kilometraje si es superior al actual
    if (km > state.vehicle.currentKm) {
      state.vehicle.currentKm = km;
    }

    const imgPaths = imgPath ? imgPath.split(",").map((s) => s.trim()).filter(Boolean) : [];
    const imageOnlyPaths = imgPaths.filter((p) => !/\.pdf(\?|$)/i.test(p));

    // Añadir a línea temporal salvo que sea solo foto estética para la galería del coche
    if (mode !== "photo") {
      state.timeline.push({
        id: "tl-" + Date.now(),
        date,
        km,
        category: mode === "maintenance" ? "Mecánica" : mode === "document" ? "ITV / Documentos" : category,
        verified: category !== "Teorías / Sin verificar",
        source,
        status: mode === "maintenance" ? "Resuelto" : mode === "document" ? "Documentado" : "Registrado",
        cost,
        title,
        description: notes || "Entrada registrada manualmente en el dossier.",
        tags: [mode === "maintenance" ? "Mantenimiento" : mode === "document" ? "Documento" : category],
        images: imageOnlyPaths
      });
    }

    // Si es documento, añadir al Archivo de Documentación desplegable
    if (mode === "document") {
      if (!Array.isArray(state.documents)) state.documents = [];
      const docType = /itv/i.test(title) ? "ITV" :
                      /factura|recibo/i.test(title) ? "Factura" :
                      /diagno|autel|obd/i.test(title) ? "Diagnosis" : "Otros";
      state.documents.unshift({
        id: "doc-" + Date.now(),
        type: docType,
        date,
        km,
        title,
        issuer: source,
        cost,
        status: "Archivado",
        summary: notes || "Documento añadido manualmente.",
        files: imgPaths.map((p, i) => ({ path: p, label: `Archivo ${i + 1} (${p.split("/").pop()})` }))
      });
    }

    // Si es mantenimiento, documento con coste o plan vinculado, añadir al libro de mantenimiento
    if (mode === "maintenance" || mntId || (mode === "document" && cost > 0)) {
      state.maintenanceLog.push({
        id: "log-" + Date.now(),
        date,
        km,
        type: mode === "document" ? "Factura / Doc" : mntId ? "Mantenimiento" : "Intervención",
        title,
        workshop: source,
        cost,
        notes
      });
    }

    // Actualizar tarjeta de mantenimiento preventivo si se vinculó
    if (mntId) {
      const targetMnt = state.maintenancePlan.find((m) => m.id === mntId);
      if (targetMnt) {
        targetMnt.lastKm = km;
        targetMnt.lastDate = date;
      }
    }

    // Si se indicaron imágenes nuevas, añadirlas a la galería en su grupo correspondiente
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
    showToast("Entrada guardada correctamente (recuerda exportar data.js para GitHub)");
  });

  // ==========================================================================
  // EXPORTAR DATA.JS LISTO PARA SOBRESCRIBIR Y SUBIR A GITHUB
  // ==========================================================================
  document.getElementById("btnExportData").addEventListener("click", () => {
    const content = `// ============================================================================\n` +
      `// DOSSIER VIVO — AUDI A4 B7 1.6 ALZ (2927 DKR)\n` +
      `// Exportado el ${new Date().toISOString().slice(0, 10)}\n` +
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
    showToast("data.js exportado · Sustitúyelo en tu carpeta audiA4 para GitHub");
  });

  // ==========================================================================
  // RENDER GLOBAL
  // ==========================================================================
  function renderAll() {
    renderSummary();
    renderTimeline();
    renderDiagnosis();
    renderMaintenance();
    renderWorkshops();
    renderGallery();
  }

  renderAll();

  // Registro seguro de Service Worker (solo en HTTPS / localhost, nunca en file://)
  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("Service Worker no registrado:", err);
      });
    });
  }
})();
