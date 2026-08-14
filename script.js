/* ============================================================
   RENDERER
   Reads CONFIG (from config.js) and builds the entire page.
   You should not need to edit this file to change content —
   edit config.js instead.
   ============================================================ */

(function () {
  const cfg = CONFIG;

  // ---------- helpers ----------
  function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '');
    const bigint = parseInt(h.length === 3
      ? h.split('').map(c => c + c).join('')
      : h, 16);
    const r = (bigint >> 16) & 255, g = (bigint >> 8) & 255, b = bigint & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function el(tag, className, html) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  // stage id -> theme color hex
  function stageColor(stageId) {
    return {
      bronze: cfg.theme.bronze,
      silver: cfg.theme.silver,
      gold: cfg.theme.gold,
      consume: cfg.theme.accentConsume
    }[stageId] || cfg.theme.gold;
  }

  // ---------- 1. Meta ----------
  document.title = cfg.meta.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', cfg.meta.description);

  // ---------- 2. Theme -> CSS custom properties ----------
  const t = cfg.theme;
  const root = document.documentElement.style;
  root.setProperty('--bg', t.bg);
  root.setProperty('--bg-elevated', t.bgElevated);
  root.setProperty('--bg-card', t.bgCard);
  root.setProperty('--bg-nav', hexToRgba(t.bg, 0.82));
  root.setProperty('--rule', t.rule);
  root.setProperty('--rule-strong', t.ruleStrong);
  root.setProperty('--text', t.text);
  root.setProperty('--text-muted', t.textMuted);
  root.setProperty('--text-faint', t.textFaint);
  root.setProperty('--bronze', t.bronze);
  root.setProperty('--silver', t.silver);
  root.setProperty('--gold', t.gold);
  root.setProperty('--gold-dim', hexToRgba(t.gold, 0.14));
  root.setProperty('--gold-glow', hexToRgba(t.gold, 0.25));
  root.setProperty('--font-display', t.fontDisplay);
  root.setProperty('--font-body', t.fontBody);
  root.setProperty('--font-mono', t.fontMono);

  // ---------- 3. Nav ----------
  document.getElementById('nav-mark').innerHTML =
    `${cfg.nav.markText}<span>·</span>${cfg.nav.markAccent}`;
  const navCta = document.getElementById('nav-cta');
  navCta.textContent = cfg.nav.ctaLabel;
  navCta.href = cfg.nav.ctaHref;

  const navPipeline = document.getElementById('nav-pipeline');
  cfg.nav.stages.forEach(stage => {
    const a = el('a', 'nav-stage', `<span class="dot"></span>${stage.label}`);
    a.href = `#${stage.anchor}`;
    a.dataset.stage = stage.id;
    a.dataset.anchor = stage.anchor;
    a.style.setProperty('--stage-color', stageColor(stage.id));
    navPipeline.appendChild(a);
  });

  // ---------- helper: eyebrow renderer ----------
  function renderEyebrow(elementId, stageId, text) {
    const wrap = document.getElementById(elementId);
    const tag = wrap.querySelector('.tag');
    tag.textContent = text;
    const color = stageColor(stageId);
    tag.style.background = hexToRgba(color, 0.14);
    tag.style.color = color;
  }

  // ---------- 4. Hero ----------
  renderEyebrow('hero-eyebrow', cfg.hero.eyebrowStage, cfg.hero.eyebrowText);
  document.getElementById('hero-headline').innerHTML =
    `${cfg.hero.headline} <em>${cfg.hero.headlineHighlight}</em>${cfg.hero.headlineSuffix}`;
  document.getElementById('hero-role').textContent = cfg.hero.roleLine;
  document.getElementById('hero-lead').textContent = cfg.hero.lead;

  const heroActions = document.getElementById('hero-actions');
  const primary = el('a', 'btn btn-primary', cfg.hero.primaryCta.label);
  primary.href = cfg.hero.primaryCta.href;
  heroActions.appendChild(primary);
  cfg.hero.secondaryCtas.forEach(cta => {
    const a = el('a', 'btn btn-secondary', cta.label);
    a.href = cta.href;
    heroActions.appendChild(a);
  });

  const heroStats = document.getElementById('hero-stats');
  cfg.hero.stats.forEach(s => {
    heroStats.appendChild(el('div', 'stat', `<span class="num">${s.num}</span><span class="label">${s.label}</span>`));
  });

  // ---------- 5. Hero pipeline SVG (generated from cfg.hero.pipeline) ----------
  (function renderPipeline() {
    const container = document.getElementById('pipeline-viz');
    const layers = cfg.hero.pipeline;
    const boxH = 70, gap = 55, startY = 30, boxW = 200, cx = 160;
    const totalH = startY + layers.length * (boxH + gap);
    let svg = `<svg viewBox="0 0 320 ${totalH}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<line x1="${cx}" y1="20" x2="${cx}" y2="${totalH - 20}" stroke="${t.rule}" stroke-width="1"/>`;

    let motionPath = '';
    layers.forEach((layer, i) => {
      const y = startY + i * (boxH + gap);
      const color = stageColor(layer.color);
      svg += `
        <rect x="${cx - boxW / 2}" y="${y}" width="${boxW}" height="${boxH}" rx="10"
              fill="${hexToRgba(color, 0.14)}" stroke="${color}" stroke-width="1"/>
        <text x="${cx}" y="${y + 30}" text-anchor="middle" fill="${color}" font-family="JetBrains Mono" font-size="11" letter-spacing="1">${layer.name}</text>
        <text x="${cx}" y="${y + 50}" text-anchor="middle" fill="${t.textMuted}" font-family="JetBrains Mono" font-size="9.5">${layer.desc}</text>
      `;
      if (i < layers.length - 1) {
        const nextY = startY + (i + 1) * (boxH + gap);
        svg += `<path d="M${cx} ${y + boxH} L${cx} ${nextY}" stroke="${t.ruleStrong}" stroke-width="1.5" fill="none"/>`;
      }
      motionPath += (i === 0 ? `M${cx} ${y + 5} L${cx} ${y + boxH}` : ` L${cx} ${y} L${cx} ${y + boxH}`);
    });

    const colorValues = layers.map(l => stageColor(l.color)).concat(stageColor(layers[layers.length - 1].color)).join(';');
    svg += `
      <circle r="4" fill="${stageColor(layers[0].color)}">
        <animateMotion dur="4.5s" repeatCount="indefinite" path="${motionPath}"/>
        <animate attributeName="fill" values="${colorValues}" dur="4.5s" repeatCount="indefinite"/>
      </circle>
    `;
    svg += `</svg>`;
    container.innerHTML = svg;
  })();

  // ---------- 6. Expertise ----------
  renderEyebrow('expertise-eyebrow', cfg.expertise.eyebrowStage, cfg.expertise.eyebrowText);
  document.getElementById('expertise-heading').textContent = cfg.expertise.heading;
  document.getElementById('expertise-subheading').textContent = cfg.expertise.subheading;

  const skillsGrid = document.getElementById('skills-grid');
  cfg.expertise.groups.forEach(group => {
    const card = el('div', 'skill-card',
      `<h3>${group.title}</h3><ul>${group.items.map(i => `<li>${i}</li>`).join('')}</ul>`);
    skillsGrid.appendChild(card);
  });

  // ---------- 7. Experience ----------
  renderEyebrow('experience-eyebrow', cfg.experience.eyebrowStage, cfg.experience.eyebrowText);
  document.getElementById('experience-heading').textContent = cfg.experience.heading;
  document.getElementById('experience-subheading').textContent = cfg.experience.subheading;

  const expList = document.getElementById('exp-list');
  cfg.experience.items.forEach(job => {
    const item = el('div', 'exp-item reveal', `
      <div class="exp-top">
        <div class="exp-title">${job.title}</div>
        <div class="exp-date">${job.date}</div>
      </div>
      <div class="exp-org">${job.org}</div>
      <div class="exp-platforms">${job.platforms}</div>
      <ul class="exp-bullets">${job.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
    `);
    expList.appendChild(item);
  });

  document.getElementById('exp-earlier').innerHTML =
    `<strong>${cfg.experience.earlier.heading}</strong>${cfg.experience.earlier.text}`;

  // ---------- 8. Credentials ----------
  renderEyebrow('credentials-eyebrow', cfg.credentials.eyebrowStage, cfg.credentials.eyebrowText);
  document.getElementById('credentials-heading').textContent = cfg.credentials.heading;

  const certGrid = document.getElementById('cert-grid');
  cfg.credentials.items.forEach(c => {
    certGrid.appendChild(el('div', 'cert-card', `<h3>${c.title}</h3><p>${c.subtitle}</p>`));
  });

  // ---------- 9. Contact ----------
  renderEyebrow('contact-eyebrow', cfg.contact.eyebrowStage, cfg.contact.eyebrowText);
  document.getElementById('contact-heading').textContent = cfg.contact.heading;
  document.getElementById('contact-text').textContent = cfg.contact.text;

  const contactLinks = document.getElementById('contact-links');
  const emailBtn = el('a', 'btn btn-primary', cfg.contact.email);
  emailBtn.href = `mailto:${cfg.contact.email}`;
  const phoneBtn = el('a', 'btn btn-secondary', cfg.contact.phone);
  phoneBtn.href = cfg.contact.phoneHref;
  contactLinks.appendChild(emailBtn);
  contactLinks.appendChild(phoneBtn);

  // ---------- 10. Footer ----------
  document.getElementById('footer-text').textContent =
    `${cfg.footer.text} · © ${new Date().getFullYear()}`;

  // ---------- 11. Scroll reveal ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(elm => io.observe(elm));

  // ---------- 12. Nav active-section tracking ----------
  const navStages = document.querySelectorAll('.nav-stage');
  const sectionEls = cfg.nav.stages
    .map(s => document.getElementById(s.anchor))
    .filter(Boolean);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navStages.forEach(s => s.classList.remove('active'));
        const match = document.querySelector(`.nav-stage[data-anchor="${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  sectionEls.forEach(s => navObserver.observe(s));
})();
