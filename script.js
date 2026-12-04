/* =====================================================================
 * 个人索引、简历与作品集站点脚本（零依赖纯原生 JS）
 * ===================================================================== */
(() => {
  'use strict';

  const SITE = window.SITE || {};
  const LIFE = window.LIFE || {};
  const NS = 'http://www.w3.org/2000/svg';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const PAGES = [
    ['', '首页'],
    ['resume', '简历'],
    ['works', '作品集'],
    ['about', '关于'],
  ];

  const PAGE_TITLE = {
    '': `${SITE.name || '个人主页'} — 个人索引、简历与作品集`,
    resume: `简历 · ${SITE.name || '个人主页'}`,
    works: `作品集 · ${SITE.name || '个人主页'}`,
    about: `关于 · ${SITE.name || '个人主页'}`,
  };

  const ROUTE_LABEL = {
    '#/resume': '简历',
    '#/works': '作品集',
    '#/about': '关于',
  };

  /* ───────── 工具函数 ───────── */
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const utc = iso => new Date(String(iso).slice(0, 10) + 'T00:00:00Z');
  const fmtZhDate = d => `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月`;

  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, v);
    }
    if (text != null) node.textContent = text;
    return node;
  };

  const svgEl = (tag, attrs = {}, text) => {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, v);
    }
    if (text != null) node.textContent = text;
    return node;
  };

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, val) { try { localStorage.setItem(key, val); } catch { /* ignore */ } },
  };

  /* ───────── 主题切换（浅色纸感 / 深色炭墨） ───────── */
  function getEffectiveTheme() {
    const saved = store.get('site-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    store.set('site-theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? '切换至浅色纸感模式' : '切换至深色炭墨模式');
      btn.setAttribute('title', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
      btn.innerHTML = theme === 'dark' ? '☀' : '☾';
    });
  }

  function initTheme() {
    const saved = store.get('site-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  /* ───────── 渲染公共顶栏与页脚 ───────── */
  function renderMastheads(activeRoute) {
    const sparkSvg = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5L14.2 9.8L21.5 12L14.2 14.2L12 21.5L9.8 14.2L2.5 12L9.8 9.8L12 2.5Z" fill="currentColor"/></svg>`;
    const theme = getEffectiveTheme();

    document.querySelectorAll('[data-masthead]').forEach(header => {
      header.replaceChildren();

      const brand = el('a', { class: 'brand-link', href: '#/' });
      const mark = el('span', { class: 'brand-mark' });
      mark.innerHTML = sparkSvg;
      const wordmark = el('span', { class: 'wordmark' }, SITE.name || '个人主页');
      brand.append(mark, wordmark);
      if (SITE.enName) {
        brand.append(el('span', { class: 'wordmark-en' }, SITE.enName));
      }

      const nav = el('nav', { class: 'site-nav', 'aria-label': '主导航' });
      for (const [key, label] of PAGES) {
        const href = key ? `#/${key}` : '#/';
        const link = el('a', { href }, label);
        if (key === activeRoute) link.setAttribute('aria-current', 'page');
        nav.append(link);
      }

      const toggle = el('button', {
        type: 'button',
        class: 'theme-toggle',
        'aria-label': theme === 'dark' ? '切换至浅色纸感模式' : '切换至深色炭墨模式',
        title: theme === 'dark' ? '切换浅色模式' : '切换深色模式',
      });
      toggle.innerHTML = theme === 'dark' ? '☀' : '☾';
      toggle.addEventListener('click', () => {
        const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });

      nav.append(toggle);
      header.append(brand, nav);
    });
  }

  function renderFooters() {
    const links = SITE.links || {};
    document.querySelectorAll('[data-footer]').forEach(footer => {
      footer.replaceChildren();
      const left = el('span', {}, `© ${new Date().getFullYear()} ${SITE.name || ''} · 更新于 ${SITE.updated || '近期'}`);
      const right = el('div', { class: 'footer-links' });

      if (links.email) {
        right.append(el('a', { href: `mailto:${links.email}` }, links.email));
      }
      if (links.github) {
        right.append(el('a', { href: links.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub'));
      }
      if (links.x) {
        right.append(el('a', { href: links.x, target: '_blank', rel: 'noopener noreferrer' }, 'X'));
      }
      if (links.xiaohongshu) {
        right.append(el('a', { href: links.xiaohongshu, target: '_blank', rel: 'noopener noreferrer' }, '小红书'));
      }
      if (links.blog) {
        right.append(el('a', { href: links.blog, target: '_blank', rel: 'noopener noreferrer' }, '博客'));
      }

      footer.append(left, right);
    });
  }

  /* ───────── 首页内容渲染 ───────── */
  function renderHome() {
    const set = (sel, text) => {
      const node = document.querySelector(sel);
      if (node && text != null) node.textContent = text;
    };

    set('[data-tagline]', SITE.tagline || 'PERSONAL INDEX');
    set('[data-hero-greeting]', SITE.heroGreeting || `你好，我是${SITE.name || ''}。`);
    set('[data-hero-intro]', SITE.heroIntro || '');
    set('[data-updated]', SITE.updated || '');

    const emailBtn = document.querySelector('[data-hero-email]');
    if (emailBtn) {
      if (SITE.links && SITE.links.email) {
        emailBtn.href = `mailto:${SITE.links.email}`;
      } else {
        emailBtn.hidden = true;
      }
    }

    // 此刻 · NOW
    const nowBox = document.querySelector('[data-now]');
    if (nowBox) {
      nowBox.replaceChildren();
      for (const [k, v] of (SITE.now || [])) {
        const row = el('div');
        row.append(el('dt', {}, k), el('dd', {}, v));
        nowBox.append(row);
      }
    }

    // 精选作品
    const featuredWrap = document.querySelector('[data-featured-works]');
    if (featuredWrap) {
      featuredWrap.replaceChildren();
      const featured = (SITE.works || []).filter(w => w.featured).slice(0, 3);
      for (const w of featured) {
        const card = el('a', { class: 'work-mini-card', href: '#/works' });
        const meta = el('div', { class: 'work-mini-meta' });
        meta.append(
          el('span', { class: 'work-mini-cat' }, w.category || '作品'),
          el('span', {}, w.year || '')
        );
        const tags = el('div', { class: 'tag-row' });
        (w.tags || []).slice(0, 3).forEach(t => tags.append(el('span', { class: 'tag' }, t)));
        card.append(meta, el('h3', {}, w.title), el('p', {}, w.tagline || w.description || ''), tags);
        featuredWrap.append(card);
      }
    }

    // 站内索引
    const indexNav = document.querySelector('[data-index-nav]');
    if (indexNav) {
      indexNav.replaceChildren();
      (SITE.indexItems || []).forEach((item, idx) => {
        const a = el('a', { href: item.route });
        a.append(
          el('span', { class: 'idx-num' }, String(idx + 1).padStart(2, '0')),
          el('span', { class: 'idx-name' }, item.name),
          el('span', { class: 'idx-en' }, item.en || ''),
          el('span', { class: 'idx-desc' }, item.desc || ''),
          el('span', { class: 'idx-arrow', 'aria-hidden': 'true' }, '→')
        );
        indexNav.append(a);
      });
    }
  }

  /* ───────── 简历页渲染 ───────── */
  function renderResume() {
    const r = SITE.resume || {};
    const banner = document.querySelector('[data-resume-banner]');
    if (banner) {
      banner.replaceChildren();
      const top = el('div', { class: 'resume-banner-top' });
      top.append(
        el('div', { class: 'resume-name' }, SITE.name || ''),
        el('div', { class: 'resume-role' }, SITE.role || '')
      );
      const meta = el('div', { class: 'resume-meta-row' });
      if (SITE.location) meta.append(el('span', {}, `坐标：${SITE.location}`));
      if (SITE.status) meta.append(el('span', {}, `状态：${SITE.status}`));
      if (SITE.links && SITE.links.email) {
        const em = el('span', {}, '邮箱：');
        em.append(el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email));
        meta.append(em);
      }
      if (SITE.links && SITE.links.github) {
        const gh = el('span', {}, 'GitHub：');
        gh.append(el('a', { href: SITE.links.github, target: '_blank', rel: 'noopener noreferrer' }, SITE.github || 'GitHub'));
        meta.append(gh);
      }
      banner.append(top, meta);
      if (r.summary) banner.append(el('p', { class: 'resume-summary' }, r.summary));
    }

    // 经历
    const expWrap = document.querySelector('[data-resume-exp]');
    if (expWrap) {
      expWrap.replaceChildren();
      for (const item of (r.experience || [])) {
        const sec = el('article', { class: 'exp-item' });
        const head = el('div', { class: 'exp-head' });
        head.append(
          el('h3', { class: 'exp-title' }, item.title),
          el('span', { class: 'exp-period' }, item.period)
        );
        const orgText = item.location ? `${item.org} · ${item.location}` : item.org;
        sec.append(head, el('p', { class: 'exp-org' }, orgText));
        if (item.summary) sec.append(el('p', { class: 'exp-summary' }, item.summary));
        if (item.highlights && item.highlights.length) {
          const ul = el('ul', { class: 'exp-bullets' });
          item.highlights.forEach(h => ul.append(el('li', {}, h)));
          sec.append(ul);
        }
        expWrap.append(sec);
      }
    }

    // 教育
    const eduWrap = document.querySelector('[data-resume-edu]');
    if (eduWrap) {
      eduWrap.replaceChildren();
      for (const ed of (r.education || [])) {
        const sec = el('article', { class: 'exp-item' });
        const head = el('div', { class: 'exp-head' });
        head.append(
          el('h3', { class: 'exp-title' }, ed.school),
          el('span', { class: 'exp-period' }, ed.period)
        );
        sec.append(head, el('p', { class: 'exp-org' }, ed.degree));
        if (ed.detail) sec.append(el('p', { class: 'exp-summary' }, ed.detail));
        eduWrap.append(sec);
      }
    }

    // 技能
    const skillWrap = document.querySelector('[data-resume-skills]');
    if (skillWrap) {
      skillWrap.replaceChildren();
      for (const g of (r.skills || [])) {
        const card = el('div', { class: 'skill-card' });
        card.append(el('h3', {}, g.group));
        const tags = el('div', { class: 'tag-row' });
        (g.items || []).forEach(it => tags.append(el('span', { class: 'tag' }, it)));
        card.append(tags);
        skillWrap.append(card);
      }
    }

    // 奖项
    const honorWrap = document.querySelector('[data-resume-honors]');
    const honorBlock = document.querySelector('[data-resume-honors-wrap]');
    if (honorWrap && honorBlock) {
      const list = r.honors || [];
      if (!list.length) {
        honorBlock.hidden = true;
      } else {
        honorBlock.hidden = false;
        honorWrap.replaceChildren();
        for (const h of list) {
          const li = el('li');
          li.append(el('span', { class: 'honor-year' }, h.year), el('span', {}, h.title));
          honorWrap.append(li);
        }
      }
    }

    // 打印按钮
    const printBtn = document.querySelector('[data-print-resume]');
    if (printBtn && !printBtn.dataset.bound) {
      printBtn.dataset.bound = '1';
      printBtn.addEventListener('click', () => window.print());
    }
  }

  /* ───────── 作品集页渲染与分类筛选 ───────── */
  let currentCategory = '全部';

  function renderWorks() {
    const works = SITE.works || [];
    const filterBar = document.querySelector('[data-works-filter]');
    const listWrap = document.querySelector('[data-works-list]');
    if (!filterBar || !listWrap) return;

    const categories = ['全部', ...Array.from(new Set(works.map(w => w.category).filter(Boolean)))];
    filterBar.replaceChildren();
    for (const cat of categories) {
      const btn = el('button', {
        type: 'button',
        class: `filter-pill${cat === currentCategory ? ' active' : ''}`,
        role: 'tab',
        'aria-selected': String(cat === currentCategory),
      }, cat);
      btn.addEventListener('click', () => {
        currentCategory = cat;
        renderWorks();
      });
      filterBar.append(btn);
    }

    listWrap.replaceChildren();
    const filtered = currentCategory === '全部'
      ? works
      : works.filter(w => w.category === currentCategory);

    for (const w of filtered) {
      const card = el('article', { class: 'work-card' });
      const head = el('div', { class: 'work-card-head' });
      head.append(
        el('span', { class: 'work-badge' }, w.category || '项目'),
        el('span', {}, w.year || '')
      );
      card.append(head, el('h2', {}, w.title));
      if (w.role) card.append(el('p', { class: 'work-role' }, `角色：${w.role}`));
      if (w.tagline) card.append(el('p', { class: 'work-tagline' }, w.tagline));
      if (w.description) card.append(el('p', { class: 'work-desc' }, w.description));

      if (w.highlights && w.highlights.length) {
        const ul = el('ul', { class: 'work-highlights' });
        w.highlights.forEach(h => ul.append(el('li', {}, h)));
        card.append(ul);
      }

      const foot = el('div', { class: 'work-foot' });
      if (w.tags && w.tags.length) {
        const tags = el('div', { class: 'tag-row' });
        w.tags.forEach(t => tags.append(el('span', { class: 'tag' }, t)));
        foot.append(tags);
      }
      if (w.links && w.links.length) {
        const linksRow = el('div', { class: 'work-links' });
        w.links.forEach(l => {
          linksRow.append(el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, `${l.label} ↗`));
        });
        foot.append(linksRow);
      }
      card.append(foot);
      listWrap.append(card);
    }
  }

  /* ───────── 关于页渲染 ───────── */
  function renderAbout() {
    const ab = SITE.about || {};
    const prose = document.querySelector('[data-about-prose]');
    if (prose) {
      prose.replaceChildren();
      (ab.paragraphs || []).forEach(p => prose.append(el('p', {}, p)));
    }

    const pWrap = document.querySelector('[data-about-principles]');
    if (pWrap) {
      pWrap.replaceChildren();
      (ab.principles || []).forEach(pr => {
        const card = el('div', { class: 'principle-card' });
        card.append(el('h3', {}, pr.title), el('p', {}, pr.text));
        pWrap.append(card);
      });
    }

    const bWrap = document.querySelector('[data-about-books]');
    if (bWrap) {
      bWrap.replaceChildren();
      (ab.books || []).forEach(bk => {
        const card = el('article', { class: 'book-card' });
        const head = el('div', { class: 'book-head' });
        head.append(
          el('h3', { class: 'book-title' }, `《${bk.title}》`),
          el('span', { class: 'book-author' }, bk.author || '')
        );
        card.append(head);
        if (bk.note) card.append(el('p', { class: 'book-note' }, bk.note));
        bWrap.append(card);
      });
    }

    const cWrap = document.querySelector('[data-about-contact]');
    if (cWrap) {
      cWrap.replaceChildren();
      cWrap.append(el('h2', {}, '写信或打个招呼'));
      const p = el('p');
      if (SITE.links && SITE.links.email) {
        p.append('无论是探讨 AI 产品、视觉创作、潜在合作，还是单纯聊聊最近读到的好书，都很欢迎来信：');
        p.append(el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email));
        p.append('。');
      } else {
        p.textContent = '欢迎在 data.js 中补充你的联系邮箱或社交链接。';
      }
      cWrap.append(p);
    }
  }

  /* ───────── 交互式 SVG 时间轴 ───────── */
  const TONE_VAR = {
    terracotta: 'var(--tone-terracotta)',
    sage: 'var(--tone-sage)',
    ochre: 'var(--tone-ochre)',
    slate: 'var(--tone-slate)',
    ink: 'var(--tone-ink)',
  };
  const DEFAULT_TONES = ['sage', 'ochre', 'slate', 'terracotta'];
  const VINE_DASH = ['6 4', '2 4', '9 4 2 4', '4 4'];

  function createTimeline(svg, lens) {
    let items = [];
    let lastW = 0;
    let stripTimer = 0;
    let hasRevealed = false;

    const lensK = lens.querySelector('.lens-kicker');
    const lensT = lens.querySelector('.lens-title');
    const lensM = lens.querySelector('.lens-meta');
    const lensMore = lens.querySelector('.lens-more');
    const lensClose = lens.querySelector('.lens-close');

    function setLens(kicker, title, meta, more, on = true) {
      lensK.textContent = kicker;
      lensT.textContent = title;
      lensM.textContent = meta;
      lensMore.hidden = !more;
      if (more) {
        lensMore.href = more;
        lensMore.textContent = `前往「${ROUTE_LABEL[more] || '详情'}」查看完整内容 →`;
      }
      lens.classList.toggle('on', on);
    }

    function resetLens() {
      setLens(
        '细观',
        '将指针移至时间轴，或点击任意节点。',
        '上方横条记录不同阶段的工作与求学轨迹，下方虚线是贯穿多年的长期习惯与兴趣。',
        null,
        false
      );
    }

    function clear() {
      svg.classList.remove('dim');
      svg.querySelectorAll('.on, .lit').forEach(n => n.classList.remove('on', 'lit'));
      resetLens();
    }

    function highlight(lit, onNode, kicker, title, meta, more) {
      clear();
      svg.classList.add('dim');
      lit.forEach(n => n.classList.add('lit'));
      onNode.classList.add('on');
      setLens(kicker, title, meta, more, true);
    }

    function bindInteractive(node, show, label) {
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      if (label) node.setAttribute('aria-label', label);
      node.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); });
      node.addEventListener('focus', show);
      node.addEventListener('click', e => { e.stopPropagation(); show(); });
      node.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          show();
        }
      });
    }

    lensClose.addEventListener('click', clear);
    svg.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && !svg.contains(document.activeElement)) clear();
    });

    function runReveal(animate) {
      if (!items.length) return;
      if (!animate || reduceMotion.matches) {
        items.forEach(({ node }) => node.classList.remove('tl-pre', 'tl-in'));
        return;
      }
      items.forEach(({ node }) => {
        node.classList.remove('tl-in');
        node.classList.add('tl-pre');
      });
      void svg.getBoundingClientRect();
      let maxDelay = 0;
      items.forEach(({ node, delay }) => {
        node.style.setProperty('--d', `${Math.round(delay)}ms`);
        node.classList.add('tl-in');
        node.classList.remove('tl-pre');
        maxDelay = Math.max(maxDelay, delay);
      });
      clearTimeout(stripTimer);
      stripTimer = setTimeout(() => {
        svg.querySelectorAll('.tl-in').forEach(n => n.classList.remove('tl-in'));
      }, maxDelay + 560);
    }

    function build(animate = false) {
      const rectW = Math.round(svg.getBoundingClientRect().width);
      if (!rectW) return;
      lastW = rectW;

      const compact = rectW < 580;
      const W = Math.max(300, rectW);
      const X0 = compact ? 16 : 188;
      const X1 = W - (compact ? 18 : 32);
      const TOP = compact ? 54 : 46;
      const LANE = compact ? 58 : 48;
      const AXIS_GAP = compact ? 42 : 34;
      const V_GAP = compact ? 48 : 40;
      const V_STEP = compact ? 30 : 28;

      svg.replaceChildren();
      clear();
      items = [];

      const tStart = utc(LIFE.start || '2020-07-01').getTime();
      const tEnd = Date.now();
      const xOf = d => Math.round(X0 + clamp((d.getTime() - tStart) / (tEnd - tStart), 0, 1) * (X1 - X0));

      const rangeEl = document.querySelector('[data-tl-range]');
      if (rangeEl) {
        rangeEl.textContent = `${new Date(tStart).getUTCFullYear()} — 今`;
      }

      const chapters = (LIFE.limbs || [])
        .map(l => ({ ...l, startDate: utc(l.start), endDate: l.end === 'now' ? null : utc(l.end) }))
        .sort((a, b) => a.startDate - b.startDate);
      const vines = LIFE.vines || [];
      const marks = LIFE.marks || [];

      const axisY = TOP + Math.max(0, chapters.length - 1) * LANE + 18 + AXIS_GAP;
      const vTop = axisY + V_GAP;
      const height = vTop + Math.max(0, vines.length - 1) * V_STEP + 26;
      svg.setAttribute('viewBox', `0 0 ${W} ${height}`);

      const layers = {};
      for (const name of ['grid', 'rows', 'leaves', 'vines', 'marks', 'now']) {
        layers[name] = svgEl('g', { class: `layer-${name}` });
        svg.append(layers[name]);
      }

      // 年份网格
      const startYear = new Date(tStart).getUTCFullYear();
      const endYear = new Date(tEnd).getUTCFullYear();
      for (let yr = startYear; yr <= endYear; yr++) {
        const d = new Date(Date.UTC(yr, 0, 1));
        if (d.getTime() < tStart) continue;
        const x = xOf(d);
        layers.grid.append(svgEl('line', { class: 'tl-grid', x1: x, y1: TOP - 20, x2: x, y2: axisY }));
        if (!compact || yr % 2 === 0) {
          layers.grid.append(svgEl('text', { class: 'tl-year', x, y: axisY + 20, 'text-anchor': 'middle' }, String(yr)));
        }
      }
      layers.grid.append(svgEl('line', { class: 'tl-axis', x1: X0, y1: axisY, x2: X1, y2: axisY }));

      // 今日标尺
      layers.now.append(svgEl('line', { class: 'tl-today-line', x1: X1, y1: TOP - 20, x2: X1, y2: axisY }));
      layers.now.append(svgEl('circle', { class: 'tl-now-dot', cx: X1, cy: TOP - 22, r: 3.5 }));
      layers.now.append(svgEl('text', { class: 'tl-now-label', x: X1 - 7, y: TOP - 28, 'text-anchor': 'end' }, 'NOW'));

      // 阶段横条与里程碑节点
      chapters.forEach((ch, i) => {
        const y = TOP + i * LANE;
        const x1 = xOf(ch.startDate);
        const x2 = ch.endDate ? xOf(ch.endDate) : X1;
        const barW = Math.max(18, x2 - x1);
        const toneKey = ch.tone || (ch.endDate ? DEFAULT_TONES[i % DEFAULT_TONES.length] : 'terracotta');
        const fill = TONE_VAR[toneKey] || 'var(--accent)';

        const g = svgEl('g', { class: 'ch' });
        const leafNodes = [];

        // 透明点击热区
        g.append(svgEl('rect', { class: 'tl-hit', x: compact ? x1 : 0, y: y - 16, width: compact ? barW : X1, height: 34 }));

        if (compact) {
          g.append(svgEl('text', { class: 'ch-name', x: x1, y: y - 14 }, ch.name));
        } else {
          g.append(svgEl('text', { class: 'ch-name', x: X0 - 18, y: y + 4, 'text-anchor': 'end' }, ch.name));
          g.append(svgEl('text', { class: 'ch-span', x: X0 - 18, y: y + 18, 'text-anchor': 'end' }, ch.span || ''));
        }

        g.append(svgEl('rect', {
          class: 'ch-bar',
          x: x1,
          y: y - 5,
          width: barW,
          height: 11,
          fill,
        }));

        layers.rows.append(g);
        items.push({ node: g, delay: 90 + i * 110 });

        const leaves = ch.leaves || [];
        leaves.forEach((lf, j) => {
          const frac = (j + 1) / (leaves.length + 1);
          const lx = Math.round(x1 + barW * frac);
          const lg = svgEl('g', { class: 'ch-leaf' });
          lg.append(svgEl('rect', { class: 'tl-hit', x: lx - 11, y: y - 24, width: 22, height: 22 }));
          lg.append(svgEl('line', { class: 'leaf-stem', x1: lx, y1: y - 5, x2: lx, y2: y - 15 }));
          lg.append(svgEl('circle', { class: 'leaf-tip', cx: lx, cy: y - 16, r: 4 }));
          layers.leaves.append(lg);
          leafNodes.push(lg);
          items.push({ node: lg, delay: 170 + i * 110 + j * 55 });

          bindInteractive(
            lg,
            () => highlight([g, lg], lg, `${ch.name} · ${lf.year || ''}`, lf.title, lf.text, ch.more),
            `${ch.name}：${lf.title}`
          );
        });

        bindInteractive(
          g,
          () => highlight([g, ...leafNodes], g, ch.span || '阶段经历', ch.name, ch.blurb || '', ch.more),
          `${ch.name}（${ch.span || ''}）`
        );
      });

      // 长期实践脉络（虚线）
      const vineMap = new Map();
      vines.forEach((v, i) => {
        const y = vTop + i * V_STEP;
        const vg = svgEl('g', { class: 'tl-vine-g' });
        vg.append(svgEl('rect', { class: 'tl-hit', x: 0, y: y - 12, width: X1, height: 24 }));
        vg.append(svgEl('line', {
          class: 'tl-vine-line',
          x1: X0,
          y1: y,
          x2: X1,
          y2: y,
          'stroke-dasharray': VINE_DASH[i % VINE_DASH.length],
        }));

        if (compact) {
          vg.append(svgEl('text', { class: 'tl-vine-label', x: X0, y: y - 6 }, v.label));
        } else {
          vg.append(svgEl('text', { class: 'tl-vine-label', x: X0 - 18, y: y + 4, 'text-anchor': 'end' }, v.label));
        }

        layers.vines.append(vg);
        const rec = { y, node: vg, marks: [] };
        vineMap.set(v.label, rec);
        items.push({ node: vg, delay: 320 + i * 80 });

        bindInteractive(
          vg,
          () => highlight([vg, ...rec.marks], vg, '长期实践', v.title || v.label, v.text || '', v.more),
          `长期实践：${v.title || v.label}`
        );
      });

      // 重要时刻节点
      marks.forEach((m, i) => {
        const rec = vineMap.get(m.vine);
        if (!rec) return;
        const d = utc(m.date);
        const x = xOf(d);
        const mg = svgEl('g', { class: 'tl-mark-g' });
        mg.append(svgEl('circle', { class: 'tl-hit', cx: x, cy: rec.y, r: 13 }));
        mg.append(svgEl('circle', { class: 'tl-mark', cx: x, cy: rec.y, r: 5 }));
        layers.marks.append(mg);
        rec.marks.push(mg);
        items.push({ node: mg, delay: 460 + i * 70 });

        bindInteractive(
          mg,
          () => highlight([rec.node, mg], mg, `重要时刻 · ${fmtZhDate(d)}`, m.title, m.text || '', null),
          `重要时刻：${m.title}`
        );
      });

      if (animate || !hasRevealed) {
        hasRevealed = true;
        runReveal(true);
      }
    }

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const w = Math.round(svg.getBoundingClientRect().width);
        if (w && Math.abs(w - lastW) > 12) build(false);
      });
    });
    ro.observe(svg);

    return {
      show() {
        if (!lastW) build(true);
      },
      replay() {
        build(true);
      },
    };
  }

  /* ───────── Hash 单页路由 ───────── */
  let timelineCtrl = null;

  function parseRoute() {
    const raw = (location.hash || '').replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
    return ['resume', 'works', 'about'].includes(raw) ? raw : '';
  }

  function navigate() {
    const route = parseRoute();
    document.querySelectorAll('.view[data-route]').forEach(v => {
      v.hidden = v.dataset.route !== route;
    });
    renderMastheads(route);
    document.title = PAGE_TITLE[route] || PAGE_TITLE[''];
    window.scrollTo(0, 0);

    if (route === '' && timelineCtrl) {
      requestAnimationFrame(() => timelineCtrl.show());
    }
  }

  /* ───────── 初始化入口 ───────── */
  function init() {
    initTheme();
    renderHome();
    renderResume();
    renderWorks();
    renderAbout();
    renderFooters();

    const svg = document.getElementById('timeline');
    const lens = document.getElementById('lens');
    if (svg && lens) {
      timelineCtrl = createTimeline(svg, lens);
      const replayBtn = document.getElementById('replay');
      if (replayBtn) {
        replayBtn.addEventListener('click', () => timelineCtrl.replay());
      }
    }

    window.addEventListener('hashchange', navigate);
    navigate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
