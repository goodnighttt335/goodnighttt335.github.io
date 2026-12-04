/* =====================================================================
 * 张景润（良夜）个人网站渲染与路由脚本（零依赖原生 JS）
 * ===================================================================== */
(() => {
  'use strict';

  const SITE = window.SITE || {};

  const NAV_ITEMS = [
    { key: '', num: '01', label: '概览' },
    { key: 'resume', num: '02', label: '履历' },
    { key: 'works', num: '03', label: '作品' },
    { key: 'about', num: '04', label: '志趣' },
  ];

  const TITLES = {
    '': `${SITE.name || '张景润'}（良夜）— 游戏客户端开发、简历与作品集`,
    resume: `个人简历 · ${SITE.name || '张景润'}`,
    works: `作品集 · ${SITE.name || '张景润'}`,
    about: `关于与志趣 · ${SITE.name || '张景润'}`,
  };

  /* ───────── DOM 与存储工具 ───────── */
  const el = (tag, attrs = {}, text) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, v);
    }
    if (text != null) node.textContent = text;
    return node;
  };

  const setText = (sel, text) => {
    document.querySelectorAll(sel).forEach(n => {
      if (text != null) n.textContent = text;
    });
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* ───────── 深浅色主题切换 ───────── */
  function getEffectiveTheme() {
    const saved = store.get('site-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeButtons(theme) {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀' : '☾';
      btn.setAttribute('aria-label', theme === 'dark' ? '切换至浅色纸感模式' : '切换至深色炭墨模式');
      btn.setAttribute('title', theme === 'dark' ? '切换浅色纸感模式' : '切换深色炭墨模式');
    });
  }

  function initTheme() {
    const saved = store.get('site-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
    syncThemeButtons(getEffectiveTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        store.set('site-theme', next);
        syncThemeButtons(next);
      });
    });
  }

  /* ───────── 渲染左侧边栏 ───────── */
  function renderSidebar(activeRoute) {
    setText('[data-site-name]', SITE.name);
    setText('[data-site-alias]', SITE.alias);
    setText('[data-site-role]', `${SITE.role || ''} · 常驻${SITE.location || '上海'}。专注多端游戏客户端、性能优化与 3D 交互表达。`);
    setText('[data-site-status]', SITE.status);
    setText('[data-site-updated]', `更新于 ${SITE.updated || ''}`);

    const nav = document.querySelector('[data-side-nav]');
    if (nav) {
      nav.replaceChildren();
      for (const item of NAV_ITEMS) {
        const a = el('a', { href: item.key ? `#/${item.key}` : '#/' });
        if (item.key === activeRoute) a.setAttribute('aria-current', 'page');
        a.append(
          el('span', { class: 'nav-num' }, item.num),
          el('span', {}, item.label)
        );
        nav.append(a);
      }
    }

    const linksWrap = document.querySelector('[data-sidebar-links]');
    if (linksWrap && !linksWrap.dataset.rendered) {
      linksWrap.dataset.rendered = '1';
      const L = SITE.links || {};
      const entries = [
        L.email ? ['Email', `mailto:${L.email}`, false] : null,
        L.github ? ['GitHub', L.github, true] : null,
        L.feishu ? ['飞书作品集', L.feishu, true] : null,
        L.pico ? ['Pico 商店', L.pico, true] : null,
        L.bilibili ? ['B 站演示', L.bilibili, true] : null,
      ].filter(Boolean);

      for (const [label, url, external] of entries) {
        const attrs = external
          ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
          : { href: url };
        linksWrap.append(el('a', attrs, label));
      }
    }
  }

  /* ───────── 渲染页脚 ───────── */
  function renderFooters() {
    document.querySelectorAll('[data-stage-footer]').forEach(f => {
      f.replaceChildren();
      f.append(
        el('span', {}, `© ${new Date().getFullYear()} ${SITE.name || ''}（${SITE.alias || ''}）`),
        el('span', {}, '汇文明朝体 · 温暖纸感编辑版式')
      );
    });
  }

  /* ───────── 01 · 首页概览 ───────── */
  function renderHome() {
    setText('[data-issue-line]', SITE.issueLine);
    setText('[data-hero-headline]', SITE.heroHeadline);
    setText('[data-hero-subhead]', SITE.heroSubhead);
    setText('[data-hero-intro]', SITE.heroIntro);

    const feishuBtn = document.querySelector('[data-feishu-link]');
    if (feishuBtn) {
      if (SITE.links && SITE.links.feishu) {
        feishuBtn.href = SITE.links.feishu;
      } else {
        feishuBtn.hidden = true;
      }
    }

    // 三列细线元数据栏
    const metaWrap = document.querySelector('[data-meta-strip]');
    if (metaWrap) {
      metaWrap.replaceChildren();
      for (const m of (SITE.metaStrip || [])) {
        const dl = el('dl', { class: 'meta-cell' });
        dl.append(el('dt', {}, m.label), el('dd', {}, m.value));
        metaWrap.append(dl);
      }
    }

    // 代表作品 4 项
    const worksWrap = document.querySelector('[data-home-works]');
    if (worksWrap) {
      worksWrap.replaceChildren();
      const featured = (SITE.works || []).filter(w => w.featured).slice(0, 4);
      featured.forEach((w, i) => {
        const card = el('article', { class: 'showcase-card' });
        const top = el('div', { class: 'showcase-top' });
        top.append(
          el('span', { class: 'showcase-num' }, String(i + 1).padStart(2, '0')),
          el('span', { class: 'showcase-cat' }, `${w.category} · ${w.year}`)
        );
        const tags = el('div', { class: 'tag-row' });
        (w.tags || []).slice(0, 4).forEach(t => tags.append(el('span', { class: 'tag' }, t)));

        card.append(
          top,
          el('h3', {}, w.title),
          el('p', { class: 'showcase-sub' }, `${w.subtitle} · ${w.role}`),
          el('p', { class: 'showcase-desc' }, w.tagline),
          tags
        );
        worksWrap.append(card);
      });
    }

    // 纵向编年史
    const chronWrap = document.querySelector('[data-chronicle]');
    if (chronWrap) {
      chronWrap.replaceChildren();
      for (const c of (SITE.chronicle || [])) {
        const li = el('li', { class: 'chronicle-item' });
        const left = el('div', { class: 'chronicle-year-col' });
        left.append(
          el('span', { class: 'chronicle-year' }, c.year),
          el('span', { class: 'chronicle-period' }, c.period)
        );
        const right = el('div', { class: 'chronicle-body' });
        right.append(el('h3', {}, c.title), el('p', {}, c.summary));
        if (c.tags && c.tags.length) {
          const tags = el('div', { class: 'tag-row' });
          c.tags.forEach(t => tags.append(el('span', { class: 'tag' }, t)));
          right.append(tags);
        }
        li.append(left, right);
        chronWrap.append(li);
      }
    }

    // 底部三栏编辑便签
    const notesWrap = document.querySelector('[data-margin-notes]');
    if (notesWrap) {
      notesWrap.replaceChildren();
      for (const n of (SITE.marginNotes || [])) {
        const card = el('div', { class: 'note-card' });
        card.append(
          el('p', { class: 'note-kicker' }, n.kicker),
          el('h3', {}, n.title),
          el('p', {}, n.body)
        );
        notesWrap.append(card);
      }
    }
  }

  /* ───────── 02 · 简历页 ───────── */
  function renderResume() {
    const r = SITE.resume || {};
    setText('[data-resume-headline]', r.headline);

    const summaryWrap = document.querySelector('[data-resume-summary]');
    if (summaryWrap) {
      summaryWrap.replaceChildren();
      const line = el('div', { class: 'resume-contact-line' });
      line.append(el('span', {}, `${SITE.name} · ${SITE.location} · ${SITE.status}`));
      if (SITE.links && SITE.links.email) {
        const a = el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email);
        line.append(a);
      }
      if (SITE.links && SITE.links.feishu) {
        line.append(el('a', { href: SITE.links.feishu, target: '_blank', rel: 'noopener noreferrer' }, '飞书作品集 ↗'));
      }
      if (SITE.links && SITE.links.pico) {
        line.append(el('a', { href: SITE.links.pico, target: '_blank', rel: 'noopener noreferrer' }, 'Pico：龙眼直播 ↗'));
      }
      if (SITE.links && SITE.links.bilibili) {
        line.append(el('a', { href: SITE.links.bilibili, target: '_blank', rel: 'noopener noreferrer' }, 'B 站：色界共鸣 ↗'));
      }
      summaryWrap.append(line, el('p', { class: 'resume-summary-text' }, r.summary || ''));
    }

    // 工作经历
    const expWrap = document.querySelector('[data-resume-exp]');
    if (expWrap) {
      expWrap.replaceChildren();
      for (const ex of (r.experience || [])) {
        const item = el('article', { class: 'resume-entry' });
        const head = el('div', { class: 'entry-head' });
        head.append(
          el('h3', { class: 'entry-title' }, `${ex.org} · ${ex.title}`),
          el('span', { class: 'entry-period' }, ex.period)
        );
        item.append(head, el('p', { class: 'entry-sub' }, ex.location || ''));
        const ul = el('ul', { class: 'entry-list' });
        (ex.highlights || []).forEach(h => ul.append(el('li', {}, h)));
        item.append(ul);
        expWrap.append(item);
      }
    }

    // 核心项目
    const projWrap = document.querySelector('[data-resume-projects]');
    if (projWrap) {
      projWrap.replaceChildren();
      for (const p of (r.keyProjects || [])) {
        const item = el('article', { class: 'resume-entry' });
        const head = el('div', { class: 'entry-head' });
        head.append(
          el('h3', { class: 'entry-title' }, p.name),
          el('span', { class: 'entry-period' }, p.period)
        );
        item.append(head, el('p', { class: 'entry-sub' }, p.role));
        const ul = el('ul', { class: 'entry-list' });
        (p.points || []).forEach(pt => ul.append(el('li', {}, pt)));
        item.append(ul);
        projWrap.append(item);
      }
    }

    // 专业技能
    const skillWrap = document.querySelector('[data-resume-skills]');
    if (skillWrap) {
      skillWrap.replaceChildren();
      for (const s of (r.skills || [])) {
        const box = el('div', { class: 'skill-box' });
        box.append(el('h3', {}, s.group));
        const tags = el('div', { class: 'tag-row' });
        (s.items || []).forEach(k => tags.append(el('span', { class: 'tag' }, k)));
        box.append(tags);
        skillWrap.append(box);
      }
    }

    // 教育背景
    const eduWrap = document.querySelector('[data-resume-edu]');
    if (eduWrap) {
      eduWrap.replaceChildren();
      for (const ed of (r.education || [])) {
        const item = el('article', { class: 'resume-entry' });
        const head = el('div', { class: 'entry-head' });
        head.append(
          el('h3', { class: 'entry-title' }, `${ed.school} · ${ed.degree}`),
          el('span', { class: 'entry-period' }, ed.period)
        );
        item.append(
          head,
          el('p', { class: 'entry-sub' }, `${ed.location} ｜ ${ed.grade}`),
          el('p', { class: 'resume-summary-text', style: 'margin-top:8px;' }, ed.detail)
        );
        eduWrap.append(item);
      }
    }

    const printBtn = document.querySelector('[data-print-resume]');
    if (printBtn && !printBtn.dataset.bound) {
      printBtn.dataset.bound = '1';
      printBtn.addEventListener('click', () => window.print());
    }
  }

  /* ───────── 03 · 作品集页 ───────── */
  let activeCategory = '全部';

  function renderWorks() {
    const works = SITE.works || [];
    const filterBar = document.querySelector('[data-works-filter]');
    const listWrap = document.querySelector('[data-works-list]');
    if (!filterBar || !listWrap) return;

    const cats = ['全部', ...Array.from(new Set(works.map(w => w.category).filter(Boolean)))];
    filterBar.replaceChildren();
    for (const c of cats) {
      const btn = el('button', {
        type: 'button',
        class: `filter-pill${c === activeCategory ? ' active' : ''}`,
        role: 'tab',
        'aria-selected': String(c === activeCategory),
      }, c);
      btn.addEventListener('click', () => {
        activeCategory = c;
        renderWorks();
      });
      filterBar.append(btn);
    }

    listWrap.replaceChildren();
    const list = activeCategory === '全部' ? works : works.filter(w => w.category === activeCategory);
    for (const w of list) {
      const card = el('article', { class: 'archive-card' });
      const head = el('div', { class: 'archive-head' });
      head.append(
        el('span', { class: 'archive-badge' }, w.category),
        el('span', { class: 'archive-year' }, w.year)
      );
      card.append(
        head,
        el('h2', {}, w.title),
        el('p', { class: 'archive-meta' }, `${w.subtitle} ｜ 角色：${w.role}`),
        el('p', { class: 'archive-tagline' }, w.tagline),
        el('p', { class: 'archive-desc' }, w.description)
      );

      if (w.highlights && w.highlights.length) {
        const ul = el('ul', { class: 'archive-highlights' });
        w.highlights.forEach(h => ul.append(el('li', {}, h)));
        card.append(ul);
      }

      if (w.tags && w.tags.length) {
        const tags = el('div', { class: 'tag-row' });
        w.tags.forEach(t => tags.append(el('span', { class: 'tag' }, t)));
        card.append(tags);
      }

      if (w.links && w.links.length) {
        const row = el('div', { class: 'archive-links' });
        w.links.forEach(l => {
          const a = el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' });
          a.append(l.label + ' ', el('span', { class: 'arrow' }, '↗'));
          row.append(a);
        });
        card.append(row);
      }

      listWrap.append(card);
    }
  }

  /* ───────── 04 · 志趣与关于页 ───────── */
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
      for (const pr of (ab.principles || [])) {
        const card = el('div', { class: 'principle-card' });
        card.append(
          el('span', { class: 'principle-num' }, pr.num),
          el('h3', {}, pr.title),
          el('p', {}, pr.text)
        );
        pWrap.append(card);
      }
    }

    const nWrap = document.querySelector('[data-about-notes]');
    if (nWrap) {
      nWrap.replaceChildren();
      for (const w of (ab.writingsAndNotes || [])) {
        const row = el('article', { class: 'writing-row' });
        row.append(
          el('p', { class: 'writing-meta' }, w.meta),
          el('h3', {}, w.title),
          el('p', {}, w.note)
        );
        nWrap.append(row);
      }
    }

    const cWrap = document.querySelector('[data-about-contact]');
    if (cWrap) {
      cWrap.replaceChildren();
      cWrap.append(el('h2', {}, '写信或聊聊合作'));
      const p = el('p');
      p.append('无论是探讨游戏客户端架构、AI 原生工作流、独立游戏合作，还是聊聊最近读过的好书，都很欢迎来信：');
      if (SITE.links && SITE.links.email) {
        p.append(el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email));
      }
      p.append('。完整视频与实机演示也可以前往 ');
      if (SITE.links && SITE.links.feishu) {
        p.append(el('a', { href: SITE.links.feishu, target: '_blank', rel: 'noopener noreferrer' }, '飞书作品集'));
      }
      p.append(' 查看。');
      cWrap.append(p);
    }
  }

  /* ───────── Hash 路由 ───────── */
  function parseRoute() {
    const raw = (location.hash || '').replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
    return ['resume', 'works', 'about'].includes(raw) ? raw : '';
  }

  function navigate() {
    const route = parseRoute();
    document.querySelectorAll('.view[data-route]').forEach(v => {
      v.hidden = v.dataset.route !== route;
    });
    renderSidebar(route);
    document.title = TITLES[route] || TITLES[''];
    window.scrollTo(0, 0);
  }

  /* ───────── 初始化 ───────── */
  function init() {
    initTheme();
    renderHome();
    renderResume();
    renderWorks();
    renderAbout();
    renderFooters();
    window.addEventListener('hashchange', navigate);
    navigate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
