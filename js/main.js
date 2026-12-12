(function () {
  "use strict";
  const CFG = window.SITE_CONFIG;
  const { browserMockup, escapeHtml: esc } = window.Previews;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
   * İkonlar
   * ------------------------------------------------------------------ */
  const stroke = (d) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    // Rəsmi WhatsApp loqosu
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
    instagram: stroke('<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>'),
    phone: stroke('<path d="M5 4.5h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 6.4 6.4l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.6A15.5 15.5 0 0 1 3.4 6.2 1.6 1.6 0 0 1 5 4.5Z"/>'),
    arrowDown: stroke('<path d="M12 5v14M6.5 13.5 12 19l5.5-5.5"/>'),
    arrowUpRight: stroke('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
    check: stroke('<path d="m5 12.5 4.2 4.2L19 7"/>'),
    mobile: stroke('<rect x="6.5" y="2.8" width="11" height="18.4" rx="2.6"/><path d="M10.5 18h3"/>'),
    user: stroke('<circle cx="12" cy="8.3" r="3.8"/><path d="M4.5 20.2c1.3-3.6 4.2-5.4 7.5-5.4s6.2 1.8 7.5 5.4"/>'),
    bolt: stroke('<path d="M13.2 2.8 5.5 13.4h6l-.9 7.8 7.9-10.6h-6z"/>'),
    code: stroke('<path d="m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.6 4.8l-3.2 14.4"/>'),
    spark: stroke('<path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14l-6.7-2 6.7-2z"/><path d="M19 3.5v3M17.5 5h3"/>'),
    layout: stroke('<rect x="3.2" y="4" width="17.6" height="16" rx="2.6"/><path d="M3.2 9h17.6M9.5 9v11"/>'),
    gauge: stroke('<path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13.2 4-4.4"/><circle cx="12" cy="13.5" r="1.3"/>'),
    grid: stroke('<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>'),
    // Xidmət ikonları
    landing: stroke('<rect x="3" y="3.5" width="18" height="17" rx="2.6"/><path d="M3 8h18M7 12h6M7 15.5h4"/><rect x="14.5" y="11.5" width="3.5" height="5.5" rx="1"/>'),
    building: stroke('<path d="M4 20.5h16M6 20.5V5.2c0-.7.5-1.2 1.2-1.2h6.6c.7 0 1.2.5 1.2 1.2v15.3M15 9.5h3c.6 0 1 .4 1 1v10"/><path d="M9 8h3M9 11.5h3M9 15h3"/>'),
    cap: stroke('<path d="m2.5 9.5 9.5-4.6 9.5 4.6-9.5 4.6z"/><path d="M6.5 11.5v4.4c1.5 1.4 3.5 2.1 5.5 2.1s4-.7 5.5-2.1v-4.4M21.5 9.5v5.2"/>'),
    dish: stroke('<path d="M3.5 16.5h17M5 16.5a7 7 0 0 1 14 0M12 7.5V6M10.5 6h3M2.8 19.5h18.4"/>'),
    bag: stroke('<path d="M5.2 8h13.6l-1 11.3a1.6 1.6 0 0 1-1.6 1.5H7.8a1.6 1.6 0 0 1-1.6-1.5z"/><path d="M8.8 10.5V7a3.2 3.2 0 0 1 6.4 0v3.5"/>'),
    chat: stroke('<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
    search: stroke('<circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.8 15.8 4.7 4.7M8 10.8h5.6"/>'),
  };
  const icon = (n) => ICONS[n] || "";

  // Rəsmi AA loqosunun vektor versiyası (assets/logo.svg ilə eyni həndəsə)
  let monoId = 0;
  const monogram = () => {
    const n = ++monoId;
    return `<svg viewBox="190 160 700 700" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="aa-bg-${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A1832"/><stop offset="1" stop-color="#1B3870"/></linearGradient>
        <linearGradient id="aa-au-${n}" x1="345" y1="0" x2="735" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C6A04E"/><stop offset=".5" stop-color="#F6DA8E"/><stop offset="1" stop-color="#C6A04E"/></linearGradient>
      </defs>
      <rect x="194" y="164" width="692" height="692" rx="160" fill="url(#aa-bg-${n})" stroke="rgba(246,218,142,.28)" stroke-width="8"/>
      <path fill="#FFFFFF" d="M293 715 415 296 537 715 502 725 415 424 327 725Z"/>
      <path fill="#FFFFFF" d="M543 715 665 296 787 715 752 725 665 424 577 725Z"/>
      <rect x="345" y="598" width="390" height="22" fill="url(#aa-au-${n})"/>
    </svg>`;
  };

  /* ------------------------------------------------------------------
   * Əlaqə linkləri (hamısı konfiqurasiyadan)
   * ------------------------------------------------------------------ */
  const C = CFG.contact;
  const waLink = (msg = C.defaultMessage) => `https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  const cleanName = (v) => String(v || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  // Ad yazılıbsa eyni default mesaja yalnız ad əlavə olunur: "Salam! Mən Ad Soyad. Veb-sayt ..."
  const messageFor = (name) => (name ? C.defaultMessage.replace(/^Salam!\s*/, `Salam! Mən ${name}. `) : C.defaultMessage);

  function hydrateStatic() {
    $$("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.dataset.icon);
      el.classList.add("icon");
    });
    $$("[data-monogram]").forEach((el) => (el.innerHTML = monogram()));
    $$("[data-wa]").forEach((el) => (el.href = waLink()));
    $$("[data-wa-display]").forEach((el) => (el.textContent = C.whatsappDisplay));
    $$("[data-tel]").forEach((el) => (el.href = `tel:${C.phoneTel}`));
    $$("[data-ig], [data-ig-link]").forEach((el) => (el.href = C.instagramUrl));
    $$("[data-ig], [data-ig-handle]").forEach((el) => (el.textContent = C.instagramHandle));
    $("#year").textContent = new Date().getFullYear();

    const count = String(CFG.projects.length).padStart(2, "0");
    $("#project-count").textContent = count;
    $("#profile-count").textContent = CFG.projects.length;
    $("#profile-sectors").textContent = CFG.filters
      .filter((f) => f.key !== "all" && CFG.projects.some((p) => p.categoryKey === f.key))
      .map((f) => f.label)
      .join(" · ");
  }

  /* ------------------------------------------------------------------
   * Hero kompozisiyası — real layihə maketlərindən
   * ------------------------------------------------------------------ */
  function renderHero() {
    const byId = (id) => CFG.projects.find((p) => p.id === id);
    const front = byId("vita-med") || CFG.projects[0];
    const back = byId("ocaqbasi") || CFG.projects[1];
    if (front) $("#hero-front").innerHTML = browserMockup(front);
    if (back) $("#hero-back").innerHTML = browserMockup(back);
  }

  /* ------------------------------------------------------------------
   * Portfolio + filtrləmə (yalnız categoryKey ilə)
   * ------------------------------------------------------------------ */
  const projectCards = new Map();

  function projectCard(p, i) {
    const el = document.createElement("article");
    el.className = "project";
    el.dataset.category = p.categoryKey;
    el.innerHTML = `
      <a class="project__preview" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
        ${browserMockup(p)}
        <span class="project__overlay"><span>Sayta bax ↗</span></span>
      </a>
      <div class="project__body">
        <div class="project__meta">
          <span class="project__index">${String(i + 1).padStart(2, "0")}</span>
          <span class="project__cat">${esc(p.categoryLabel)}</span>
        </div>
        <h3 class="project__name">${esc(p.name)}</h3>
        <p class="project__desc">${esc(p.description)}</p>
        ${
          p.features && p.features.length
            ? `<ul class="project__features">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`
            : ""
        }
        <a class="project__link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} — sayta bax (yeni pəncərədə açılır)">
          Sayta bax <span aria-hidden="true">↗</span>
        </a>
      </div>`;
    return el;
  }

  function renderPortfolio() {
    const grid = $("#projects");
    const bar = $("#filters");

    CFG.projects.forEach((p, i) => projectCards.set(p.id, projectCard(p, i)));

    bar.innerHTML = CFG.filters
      .map((f) => {
        const n = f.key === "all" ? CFG.projects.length : CFG.projects.filter((p) => p.categoryKey === f.key).length;
        return `<button type="button" class="filter" data-filter="${esc(f.key)}" aria-pressed="${f.key === "all"}">${esc(
          f.label
        )}<span class="filter__count">${n}</span></button>`;
      })
      .join("");

    const show = (key, animate) => {
      // Filtr YALNIZ categoryKey ilə — categoryLabel heç vaxt istifadə olunmur.
      const list = key === "all" ? CFG.projects : CFG.projects.filter((p) => p.categoryKey === key);
      const swap = () => {
        grid.replaceChildren(...list.map((p) => projectCards.get(p.id)));
        grid.dataset.count = String(list.length);
        $$(".project", grid).forEach((c, i) => c.style.setProperty("--i", i));
        if (list.length === 0) {
          grid.innerHTML = `<p class="projects__empty">Bu sahə üzrə layihə tezliklə əlavə olunacaq.</p>`;
        }
        grid.classList.remove("is-leaving");
        if (animate) {
          grid.classList.remove("is-entering");
          void grid.offsetWidth;
          grid.classList.add("is-entering");
        }
      };
      if (animate && !reduceMotion) {
        grid.classList.add("is-leaving");
        setTimeout(swap, 220);
      } else swap();
    };

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn || btn.getAttribute("aria-pressed") === "true") return;
      $$(".filter", bar).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      show(btn.dataset.filter, true);
    });

    show("all", false);
  }

  /* ------------------------------------------------------------------
   * Xidmətlər və proses
   * ------------------------------------------------------------------ */
  function renderServices() {
    $("#services").innerHTML = CFG.services
      .map(
        (s, i) => `
        <article class="service reveal" style="--i:${i % 4}">
          <span class="service__no">${String(i + 1).padStart(2, "0")}</span>
          <span class="service__icon">${icon(s.icon)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </article>`
      )
      .join("");
  }

  function renderSteps() {
    $("#steps").innerHTML = CFG.steps
      .map(
        (s, i) => `
        <li class="step reveal" style="--i:${i}">
          <div class="step__marker"><span>${esc(s.no)}</span></div>
          <div class="step__card">
            <span class="step__label">Addım ${esc(s.no)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
          </div>
        </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------
   * Sadə əlaqə: istəyə bağlı ad → WhatsApp
   * ------------------------------------------------------------------ */
  function setupQuickContact() {
    const form = $("#quick-contact");
    const input = $("#q-name");
    const btn = $("#q-btn");
    const preview = $("#q-preview");
    const update = () => {
      const msg = messageFor(cleanName(input.value));
      btn.href = waLink(msg);
      preview.textContent = msg;
    };
    input.addEventListener("input", update);
    input.addEventListener("change", update);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      update();
      btn.click();
    });
    update();
  }

  /* ------------------------------------------------------------------
   * Naviqasiya, animasiyalar
   * ------------------------------------------------------------------ */
  function setupNav() {
    const nav = $("#nav");
    const toggle = $("#nav-toggle");
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const close = () => {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menyunu aç");
    };
    toggle.addEventListener("click", () => {
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menyunu bağla" : "Menyunu aç");
    });
    $$("#nav-links a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => e.key === "Escape" && close());
    window.addEventListener("resize", () => window.innerWidth > 960 && close());

    // Aktiv bölmə
    const links = $$("[data-nav]");
    const map = { proses: "xidmetler" };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const id = map[en.target.id] || en.target.id;
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  function setupReveal() {
    const els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  hydrateStatic();
  renderHero();
  renderPortfolio();
  renderServices();
  renderSteps();
  setupQuickContact();
  setupNav();
  setupReveal();
  requestAnimationFrame(() => document.body.classList.add("is-ready"));
})();
