/**
 * Layihə önizləmələri — fərdi brauzer maketləri.
 * Bunlar real ekran görüntüsü deyil; hər layihənin sahəsinə uyğun
 * hazırlanmış vizual təqdimatdır. Hər şablon `preview.theme` (rənglər)
 * və `preview.content` (mətnlər) ilə idarə olunur.
 */
(function () {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Maketlər daxilində istifadə olunan kiçik ikonlar
  const ico = {
    sigma: '<path d="M17 5H7l6 7-6 7h10"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/>',
    code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>',
    heart: '<path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z"/>',
    child: '<circle cx="12" cy="6.5" r="2.5"/><path d="M7 11.5l5-2 5 2M12 9.5v5M9 20l3-5.5 3 5.5"/>',
    pulse: '<path d="M3.5 12h4l2-5 4 10 2-5h5"/>',
    cap: '<path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5z"/><path d="M6.5 11.5v4.2c1.5 1.4 3.5 2.1 5.5 2.1s4-.7 5.5-2.1v-4.2M21.5 9.5v5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    star: '<path d="m12 3.8 2.4 5 5.4.6-4 3.7 1.1 5.3L12 15.7l-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z"/>',
    bolt: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>',
    leaf: '<path d="M5 19c0-8 5.5-13 14-14-1 8.5-6 14-14 14Zm0 0 7-7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s6.5-6 6.5-11.2a6.5 6.5 0 0 0-13 0C5.5 15 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/>',
  };
  const svg = (name, cls = "") =>
    `<svg class="mk-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[name] || ""}</svg>`;

  const line = (w, cls = "") => `<span class="mk-line ${cls}" style="width:${w}%"></span>`;
  const nav = (c, logoHtml) =>
    `<div class="mk-nav"><div class="mk-logo">${logoHtml}</div><ul>${c.nav
      .map((n) => `<li>${esc(n)}</li>`)
      .join("")}</ul><span class="mk-btn mk-btn--sm">${esc(c.cta)}</span></div>`;

  const Templates = {
    /* ---------- TƏHSİL ---------- */
    academy(c) {
      return `
      ${nav(c, `<span class="mk-a-mark">${svg("star")}</span>${esc(c.brand)}<em>ACADEMY</em>`)}
      <div class="mk-a-hero">
        <div class="mk-a-copy">
          <span class="mk-eyebrow">${esc(c.eyebrow)}</span>
          <h4>${esc(c.headline[0])}<br><span>${esc(c.headline[1])}</span></h4>
          <div class="mk-lines">${line(88)}${line(70)}</div>
          <div class="mk-row"><span class="mk-btn">${esc(c.primaryBtn)}</span><span class="mk-btn mk-btn--ghost">${esc(c.secondaryBtn)}</span></div>
        </div>
        <div class="mk-a-visual">
          <div class="mk-a-orb">${svg("cap")}</div>
          <div class="mk-a-badge mk-a-badge--1">${svg("star")}<span>${line(100)}${line(60)}</span></div>
          <div class="mk-a-badge mk-a-badge--2"><b>A+</b><span>${line(100)}${line(70)}</span></div>
        </div>
      </div>
      <div class="mk-a-courses">
        ${c.courses
          .map(
            (k) => `<div class="mk-a-course mk-tone-${k.tone}">
              <span class="mk-a-ci">${svg(k.icon)}</span>
              <strong>${esc(k.title)}</strong>
              <div class="mk-lines">${line(90)}${line(64)}</div>
              <div class="mk-a-meter"><i></i></div>
            </div>`
          )
          .join("")}
      </div>`;
    },

    /* ---------- FİTNESS ---------- */
    fitness(c) {
      return `
      ${nav(c, `${svg("bolt", "mk-f-bolt")}${esc(c.brand)}`)}
      <div class="mk-f-hero">
        <div class="mk-f-copy">
          <span class="mk-f-tag">${esc(c.tag)}</span>
          <h4>${esc(c.headline[0])}<br><span>${esc(c.headline[1])}</span></h4>
          <div class="mk-lines">${line(80)}${line(56)}</div>
          <div class="mk-row"><span class="mk-btn">${esc(c.primaryBtn)} →</span></div>
        </div>
        <div class="mk-f-visual">
          <div class="mk-f-slab"></div>
          <svg class="mk-f-barbell" viewBox="0 0 200 60" aria-hidden="true">
            <rect x="20" y="27" width="160" height="6" rx="3"/>
            <rect x="34" y="8" width="14" height="44" rx="3"/><rect x="50" y="14" width="10" height="32" rx="3"/>
            <rect x="152" y="8" width="14" height="44" rx="3"/><rect x="140" y="14" width="10" height="32" rx="3"/>
          </svg>
          <span class="mk-f-big">IC</span>
        </div>
      </div>
      <div class="mk-f-programs">
        ${c.programs
          .map(
            (p, i) => `<div class="mk-f-prog"><span>0${i + 1}</span><strong>${esc(p)}</strong><div class="mk-lines">${line(70)}</div><i></i></div>`
          )
          .join("")}
      </div>`;
    },

    /* ---------- RESTORAN ---------- */
    restaurant(c) {
      return `
      ${nav(c, `<span class="mk-r-flame">${svg("leaf")}</span>${esc(c.brand)}`)}
      <div class="mk-r-hero">
        <div class="mk-r-copy">
          <span class="mk-eyebrow">— ${esc(c.eyebrow)}</span>
          <h4>${esc(c.headline)}</h4>
          <div class="mk-lines">${line(84)}${line(62)}</div>
          <div class="mk-row"><span class="mk-btn">${esc(c.primaryBtn)}</span><span class="mk-r-info">${svg("clock")}<span>${line(100)}</span></span></div>
        </div>
        <div class="mk-r-plate">
          <div class="mk-r-dish"><i class="mk-r-rice"></i><i class="mk-r-meat mk-r-meat--1"></i><i class="mk-r-meat mk-r-meat--2"></i><i class="mk-r-herb"></i></div>
          <div class="mk-r-ring"></div>
        </div>
      </div>
      <div class="mk-r-menu">
        <div class="mk-r-menu-title">Menyu</div>
        ${c.menu
          .map(
            (m) => `<div class="mk-r-item"><span class="mk-r-thumb"></span><div><strong>${esc(m.title)}</strong><small>${esc(m.note)}</small></div><span class="mk-r-dots"></span><span class="mk-r-add">${svg("plus")}</span></div>`
          )
          .join("")}
      </div>`;
    },

    /* ---------- GÖZƏLLİK ---------- */
    beauty(c) {
      return `
      ${nav(c, `<span class="mk-b-word">${esc(c.brand)}</span><em>${esc(c.brandSub)}</em>`)}
      <div class="mk-b-hero">
        <div class="mk-b-copy">
          <span class="mk-b-script">${esc(c.brand)}</span>
          <h4>${esc(c.headline)}</h4>
          <div class="mk-lines">${line(80)}${line(58)}</div>
          <div class="mk-row"><span class="mk-btn">${esc(c.primaryBtn)}</span><span class="mk-btn mk-btn--ghost">${esc(c.cta)}</span></div>
        </div>
        <div class="mk-b-arches">
          <div class="mk-b-arch mk-b-arch--1"><i></i></div>
          <div class="mk-b-arch mk-b-arch--2"><i></i></div>
          <span class="mk-b-spark">${svg("star")}</span>
        </div>
      </div>
      <div class="mk-b-services">
        ${c.services
          .map((s, i) => `<div class="mk-b-svc"><span class="mk-b-num">0${i + 1}</span><strong>${esc(s)}</strong>${line(70)}</div>`)
          .join("")}
      </div>`;
    },

    /* ---------- TİBB ---------- */
    medical(c) {
      return `
      ${nav(c, `<span class="mk-m-cross">${svg("plus")}</span>${esc(c.brand)}`)}
      <div class="mk-m-hero">
        <div class="mk-m-copy">
          <span class="mk-m-pill"><i></i>${esc(c.eyebrow)}</span>
          <h4>${esc(c.headline[0])}<br><span>${esc(c.headline[1])}</span></h4>
          <div class="mk-lines">${line(86)}${line(64)}</div>
          <div class="mk-row"><span class="mk-btn">${esc(c.primaryBtn)}</span><span class="mk-btn mk-btn--ghost">${esc(c.secondaryBtn)}</span></div>
        </div>
        <div class="mk-m-card">
          <div class="mk-m-card-head">${svg("clock")}<strong>${esc(c.cta)}</strong></div>
          <div class="mk-m-field">${line(60)}</div>
          <div class="mk-m-field">${line(45)}</div>
          <div class="mk-m-slots"><i></i><i class="on"></i><i></i><i></i></div>
          <span class="mk-btn mk-btn--block">${esc(c.cta)}</span>
        </div>
      </div>
      <div class="mk-m-services">
        ${c.services
          .map(
            (s) => `<div class="mk-m-svc"><span class="mk-m-si">${svg(s.icon)}</span><div><strong>${esc(s.title)}</strong>${line(80)}</div></div>`
          )
          .join("")}
      </div>`;
    },
  };

  /** Təkrar istifadə olunan brauzer pəncərəsi komponenti */
  function browserMockup(project, { className = "" } = {}) {
    const pv = project.preview || {};
    const tpl = Templates[pv.layout];
    let host = project.url;
    try {
      host = new URL(project.url).host;
    } catch (_) {}
    const vars = Object.entries(pv.theme || {})
      .map(([k, v]) => `--mk-${k}:${v}`)
      .join(";");
    return `
      <div class="browser ${className}">
        <div class="browser__bar">
          <span class="browser__dots"><i></i><i></i><i></i></span>
          <span class="browser__url"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/></svg>${esc(host)}</span>
          <span class="browser__spacer"></span>
        </div>
        <div class="browser__viewport">
          <div class="mk mk--${esc(pv.layout || "none")}" style="${vars}">${tpl ? tpl(pv.content || {}, project) : ""}</div>
        </div>
      </div>`;
  }

  window.Previews = { browserMockup, Templates, escapeHtml: esc };
})();
