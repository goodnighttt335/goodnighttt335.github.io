/* =====================================================================
 * 张景润（良夜）个人主页脚本：Hero 摄影画框 + 书票晾绳时间轴 + SVG 历程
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
    '': `${SITE.name || '张景润'}（${SITE.alias || '良夜'}）— 个人简历与作品集`,
    resume: `个人简历 · ${SITE.name || '张景润'}`,
    works: `作品集 · ${SITE.name || '张景润'}`,
    about: `关于 · ${SITE.name || '张景润'}`,
  };

  const ROUTE_LABEL = {
    '#/resume': '简历',
    '#/works': '作品集',
    '#/about': '关于',
  };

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

  /* ───────── 主题切换 ───────── */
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
      btn.textContent = theme === 'dark' ? '☀' : '☾';
    });
  }

  function initTheme() {
    const saved = store.get('site-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  }

  /* ───────── 藏书票几何版画 SVG（当作品未配置实机图片时的精美默认视觉） ───────── */
  const TONE_HEX = {
    terracotta: '#D97757',
    sage: '#6F8773',
    ochre: '#C08B52',
    slate: '#6B8194',
  };

  function makeExLibrisSvg(motif, tone = 'terracotta') {
    const c = TONE_HEX[tone] || TONE_HEX.terracotta;
    const shapes = {
      journal: `
        <rect x="64" y="20" width="92" height="76" rx="4" fill="none" stroke="${c}" stroke-width="1.5"/>
        <line x1="110" y1="20" x2="110" y2="96" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path d="M76 38h22M76 48h20M76 58h16M122 38h22M122 48h18" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
        <circle cx="133" cy="68" r="10" fill="${c}" opacity="0.22"/>
        <path d="M133 60v16M125 68h16" stroke="${c}" stroke-width="1.3"/>
      `,
      cube: `
        <polygon points="110,18 156,42 110,66 64,42" fill="${c}" opacity="0.16" stroke="${c}" stroke-width="1.4"/>
        <polygon points="64,42 110,66 110,100 64,76" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55"/>
        <polygon points="156,42 110,66 110,100 156,76" fill="${c}" opacity="0.08" stroke="${c}" stroke-width="1.4"/>
        <circle cx="110" cy="42" r="3" fill="${c}"/>
      `,
      cloud: `
        <path d="M52 72 Q78 44 110 58 T168 48" fill="none" stroke="${c}" stroke-width="1.6"/>
        <path d="M44 84 Q82 62 118 72 T176 64" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>
        <circle cx="144" cy="34" r="13" fill="${c}" opacity="0.2" stroke="${c}" stroke-width="1.2"/>
      `,
      link: `
        <circle cx="88" cy="58" r="24" fill="${c}" opacity="0.14" stroke="${c}" stroke-width="1.5"/>
        <circle cx="132" cy="58" r="24" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.65"/>
        <circle cx="110" cy="58" r="4" fill="${c}"/>
      `,
      voice: `
        <line x1="74" y1="58" x2="74" y2="58" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <path d="M72 48v20M84 36v44M96 26v64M108 38v40M120 22v72M132 40v36M144 48v20" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="110" cy="58" r="44" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" opacity="0.35"/>
      `,
      prism: `
        <polygon points="110,20 156,92 64,92" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.6"/>
        <polygon points="110,36 140,86 80,86" fill="${c}" opacity="0.18" stroke="${c}" stroke-width="1.3"/>
        <line x1="34" y1="62" x2="90" y2="62" stroke="${c}" stroke-width="1.4"/>
        <line x1="130" y1="56" x2="186" y2="44" stroke="${c}" stroke-width="1.2" opacity="0.7"/>
        <line x1="130" y1="68" x2="186" y2="80" stroke="currentColor" stroke-width="1.1" opacity="0.45"/>
      `,
      vr: `
        <ellipse cx="110" cy="58" rx="58" ry="26" fill="none" stroke="${c}" stroke-width="1.4"/>
        <ellipse cx="110" cy="58" rx="28" ry="40" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.5"/>
        <circle cx="110" cy="58" r="9" fill="${c}" opacity="0.25" stroke="${c}" stroke-width="1.3"/>
      `,
      arch: `
        <path d="M68 94 V54 A42 42 0 0 1 152 54 V94" fill="${c}" opacity="0.12" stroke="${c}" stroke-width="1.5"/>
        <path d="M84 94 V58 A26 26 0 0 1 136 58 V94" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.55"/>
        <line x1="50" y1="94" x2="170" y2="94" stroke="currentColor" stroke-width="1.2" opacity="0.4"/>
      `,
    };
    return `<svg viewBox="0 0 220 116" aria-hidden="true">${shapes[motif] || shapes.cube}</svg>`;
  }

  /* ───────── 顶栏与页脚 ───────── */
  function renderMastheads(activeRoute) {
    const sparkSvg = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5L14.2 9.8L21.5 12L14.2 14.2L12 21.5L9.8 14.2L2.5 12L9.8 9.8L12 2.5Z" fill="currentColor"/></svg>`;
    const theme = getEffectiveTheme();

    document.querySelectorAll('[data-masthead]').forEach(header => {
      header.replaceChildren();

      const brand = el('a', { class: 'brand-link', href: '#/' });
      const mark = el('span', { class: 'brand-mark' });
      mark.innerHTML = sparkSvg;
      const wordmark = el('span', { class: 'wordmark' }, `${SITE.name || ''} · ${SITE.alias || ''}`);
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
      }, theme === 'dark' ? '☀' : '☾');
      toggle.addEventListener('click', () => {
        applyTheme(getEffectiveTheme() === 'dark' ? 'light' : 'dark');
      });

      nav.append(toggle);
      header.append(brand, nav);
    });
  }

  function renderFooters() {
    const L = SITE.links || {};
    document.querySelectorAll('[data-footer]').forEach(footer => {
      footer.replaceChildren();
      const left = el('span', {}, `© ${new Date().getFullYear()} ${SITE.name || ''}（${SITE.alias || ''}） · 更新于 ${SITE.updated || '近期'}`);
      const right = el('div', { class: 'footer-links' });

      if (L.email) right.append(el('a', { href: `mailto:${L.email}` }, L.email));
      if (L.github) right.append(el('a', { href: L.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub'));
      if (L.feishu) right.append(el('a', { href: L.feishu, target: '_blank', rel: 'noopener noreferrer' }, '飞书作品集'));
      if (L.pico) right.append(el('a', { href: L.pico, target: '_blank', rel: 'noopener noreferrer' }, 'Pico 商店'));
      if (L.bilibili) right.append(el('a', { href: L.bilibili, target: '_blank', rel: 'noopener noreferrer' }, 'B 站演示'));

      footer.append(left, right);
    });
  }

  /* ───────── 首页渲染（含东京塔画框 & 书票晾绳时间轴） ───────── */
  function renderHome() {
    const set = (sel, text) => {
      const node = document.querySelector(sel);
      if (node && text != null) node.textContent = text;
    };

    set('[data-tagline]', SITE.tagline);
    set('[data-hero-headline]', SITE.heroHeadline);
    set('[data-hero-greeting]', SITE.heroGreeting);
    set('[data-hero-intro]', SITE.heroIntro);
    set('[data-hero-tags]', SITE.heroTags);

    const feishuBtn = document.querySelector('[data-feishu-link]');
    if (feishuBtn) {
      if (SITE.links && SITE.links.feishu) feishuBtn.href = SITE.links.feishu;
      else feishuBtn.hidden = true;
    }

    // 1. 右侧东京塔胶片画框
    const photoWrap = document.querySelector('[data-hero-photo]');
    if (photoWrap && SITE.heroPhoto) {
      photoWrap.replaceChildren();
      const mat = el('div', { class: 'hero-photo-mat' });
      mat.append(el('img', {
        src: SITE.heroPhoto.src,
        alt: SITE.heroPhoto.alt || '个人摄影作品',
        loading: 'eager',
      }));
      const cap = el('figcaption', { class: 'hero-photo-caption' });
      cap.append(
        el('span', {}, SITE.heroPhoto.caption || ''),
        el('span', { class: 'photo-credit' }, SITE.heroPhoto.credit || '')
      );
      photoWrap.append(mat, cap);
    }

    // 2. 书票晾绳：美术馆极简纸质书票（4:3 完整封面 + 单行标题，详细说明展现在下方注脚条）
    const track = document.querySelector('[data-bookmark-track]');
    if (track) {
      track.replaceChildren();
      const lineWorks = (SITE.works || []).filter(w => Boolean(w.image));
      const tilts = [-1.6, 1.3, -1.1, 1.5, -1.3, 1.1, -1.4];
      const drops = [2, 5, 7, 8, 7, 5, 2];

      lineWorks.forEach((w, idx) => {
        const card = el('article', { class: 'bookmark-card' });
        card.style.setProperty('--tilt', `${tilts[idx % tilts.length]}deg`);
        card.style.setProperty('--drop', `${drops[idx % drops.length]}px`);

        const pin = el('span', { class: 'bookmark-pin', 'aria-hidden': 'true' });
        const hole = el('span', { class: 'bookmark-hole', 'aria-hidden': 'true' });

        const art = el('div', { class: `bookmark-art${w.imageFit === 'contain' ? ' is-contain' : ''}` });
        if (w.image) {
          art.append(el('img', { src: w.image, alt: w.title, loading: 'lazy' }));
        } else {
          art.innerHTML = makeExLibrisSvg(w.motif, w.tone);
        }

        const label = el('p', { class: 'bookmark-label' });
        const hasExt = w.links && w.links.length > 0;
        const linkAttrs = hasExt
          ? { class: 'bookmark-inline-link', href: w.links[0].url, target: '_blank', rel: 'noopener noreferrer' }
          : { class: 'bookmark-inline-link', href: '#/works' };
        label.append(el('a', linkAttrs, w.title));

        card.append(pin, hole, art, label);
        track.append(card);
      });

      initClotheslineInteraction(track, lineWorks);
    }

    // 3. 底部三栏快捷入口
    const qWrap = document.querySelector('[data-quick-nav]');
    if (qWrap) {
      qWrap.replaceChildren();
      for (const q of (SITE.quickNav || [])) {
        const card = el('a', { class: 'quick-card', href: q.route });
        const top = el('div', { class: 'quick-card-top' });
        top.append(el('span', {}, q.num), el('span', { class: 'arrow' }, '→'));
        card.append(top, el('h3', {}, q.title), el('p', {}, q.desc));
        qWrap.append(card);
      }
    }
  }

  /* ───────── 晾绳 Snap 吸附、居中聚焦与拖拽交互 ───────── */
  function initClotheslineInteraction(track, lineWorks) {
    if (track.dataset.bound) return;
    track.dataset.bound = '1';

    const works = lineWorks || (SITE.works || []).filter(w => Boolean(w.image));
    const cards = Array.from(track.querySelectorAll('.bookmark-card'));
    const focusBar = document.querySelector('[data-bookmark-focus]');
    let activeIdx = 0;
    let rafId = 0;

    function updateFocusBar(idx) {
      if (!focusBar || !works[idx]) return;
      const w = works[idx];
      focusBar.replaceChildren();

      const hasExt = w.links && w.links.length > 0;
      const attrs = hasExt
        ? { class: 'focus-inline-link', href: w.links[0].url, target: '_blank', rel: 'noopener noreferrer' }
        : { class: 'focus-inline-link', href: '#/works' };

      const link = el('a', attrs, w.title);
      if (hasExt) link.append(' ', el('span', { class: 'arrow' }, '↗'));

      focusBar.append(link, `：${w.tagline || ''}`);
    }

    function setActive(idx) {
      activeIdx = clamp(idx, 0, Math.max(0, cards.length - 1));
      cards.forEach((c, i) => {
        c.classList.toggle('is-active', i === activeIdx);
        c.setAttribute('aria-current', i === activeIdx ? 'true' : 'false');
      });
      updateFocusBar(activeIdx);
    }

    function centerCard(idx, smooth = true) {
      const target = cards[clamp(idx, 0, cards.length - 1)];
      if (!target) return;
      const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
      setActive(idx);
    }

    function findClosestIndex() {
      const centerX = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const cCenter = c.offsetLeft + c.offsetWidth / 2;
        const d = Math.abs(cCenter - centerX);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    }

    track.addEventListener('scroll', () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const closest = findClosestIndex();
        if (closest !== activeIdx) setActive(closest);
      });
    }, { passive: true });

    // 点击任意非当前书票，平滑吸附居中
    cards.forEach((card, idx) => {
      card.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        if (idx !== activeIdx) {
          e.preventDefault();
          centerCard(idx, true);
        }
      });
    });

    // 鼠标拖拽 + 释放自动吸附最近书票
    let isDown = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    track.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      isDown = true;
      moved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', e => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startScroll - dx;
    });

    const endDrag = e => {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
      if (moved) {
        centerCard(findClosestIndex(), true);
      }
    };

    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('click', e => {
      if (moved) {
        e.preventDefault();
        moved = false;
      }
    }, true);

    // 左右按钮逐张精准吸附切换
    const prevBtn = document.querySelector('[data-line-prev]');
    const nextBtn = document.querySelector('[data-line-next]');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => centerCard(Math.max(0, activeIdx - 1), true));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => centerCard(Math.min(cards.length - 1, activeIdx + 1), true));
    }

    // 初始聚焦到第 2 张，使左右两侧均有书票自然露出，一眼呈现居中聚焦与可滑动感
    requestAnimationFrame(() => centerCard(Math.min(1, cards.length - 1), false));
  }

  /* ───────── 简历页渲染 ───────── */
  function renderResume() {
    const r = SITE.resume || {};
    const banner = document.querySelector('[data-resume-banner]');
    if (banner) {
      banner.replaceChildren();
      const top = el('div', { class: 'resume-banner-top' });
      top.append(
        el('div', { class: 'resume-name' }, `${SITE.name}（${SITE.alias}）`),
        el('div', { class: 'resume-role' }, SITE.role)
      );
      const meta = el('div', { class: 'resume-meta-row' });
      meta.append(el('span', {}, `坐标：${SITE.location}`), el('span', {}, `状态：${SITE.status}`));
      if (SITE.links && SITE.links.email) {
        const em = el('span', {}, '邮箱：');
        em.append(el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email));
        meta.append(em);
      }
      if (SITE.links && SITE.links.feishu) {
        meta.append(el('a', { href: SITE.links.feishu, target: '_blank', rel: 'noopener noreferrer' }, '飞书作品集 ↗'));
      }
      if (SITE.links && SITE.links.pico) {
        meta.append(el('a', { href: SITE.links.pico, target: '_blank', rel: 'noopener noreferrer' }, 'Pico：龙眼直播 ↗'));
      }
      banner.append(top, meta);
      if (r.summary) banner.append(el('p', { class: 'resume-summary' }, r.summary));
    }

    const expWrap = document.querySelector('[data-resume-exp]');
    if (expWrap) {
      expWrap.replaceChildren();
      for (const item of (r.experience || [])) {
        const sec = el('article', { class: 'exp-item' });
        const head = el('div', { class: 'exp-head' });
        head.append(
          el('h3', { class: 'exp-title' }, `${item.org} · ${item.title}`),
          el('span', { class: 'exp-period' }, item.period)
        );
        sec.append(head, el('p', { class: 'exp-org' }, item.location || ''));
        if (item.highlights && item.highlights.length) {
          const ul = el('ul', { class: 'exp-bullets' });
          item.highlights.forEach(h => ul.append(el('li', {}, h)));
          sec.append(ul);
        }
        expWrap.append(sec);
      }
    }

    const projWrap = document.querySelector('[data-resume-projects]');
    if (projWrap) {
      projWrap.replaceChildren();
      for (const p of (r.keyProjects || [])) {
        const sec = el('article', { class: 'exp-item' });
        const head = el('div', { class: 'exp-head' });
        head.append(
          el('h3', { class: 'exp-title' }, p.name),
          el('span', { class: 'exp-period' }, p.period)
        );
        sec.append(head, el('p', { class: 'exp-org' }, p.role));
        const ul = el('ul', { class: 'exp-bullets' });
        (p.points || []).forEach(pt => ul.append(el('li', {}, pt)));
        sec.append(ul);
        projWrap.append(sec);
      }
    }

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

    const eduWrap = document.querySelector('[data-resume-edu]');
    if (eduWrap) {
      eduWrap.replaceChildren();
      for (const ed of (r.education || [])) {
        const sec = el('article', { class: 'exp-item' });
        const head = el('div', { class: 'exp-head' });
        head.append(
          el('h3', { class: 'exp-title' }, `${ed.school} · ${ed.degree}`),
          el('span', { class: 'exp-period' }, ed.period)
        );
        sec.append(head, el('p', { class: 'exp-org' }, `${ed.location} ｜ ${ed.grade}`));
        if (ed.detail) sec.append(el('p', { class: 'exp-summary' }, ed.detail));
        eduWrap.append(sec);
      }
    }

    const printBtn = document.querySelector('[data-print-resume]');
    if (printBtn && !printBtn.dataset.bound) {
      printBtn.dataset.bound = '1';
      printBtn.addEventListener('click', () => window.print());
    }
  }

  /* ───────── 作品集页渲染 ───────── */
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
    const filtered = currentCategory === '全部' ? works : works.filter(w => w.category === currentCategory);

    for (const w of filtered) {
      const card = el('article', { class: 'work-card' });
      if (w.image) {
        const cover = el('div', { class: `work-cover${w.imageFit === 'contain' ? ' is-contain' : ''}` });
        cover.append(el('img', { src: w.image, alt: w.title, loading: 'lazy' }));
        card.append(cover);
      }
      const head = el('div', { class: 'work-card-head' });
      head.append(
        el('span', { class: 'work-badge' }, w.category || '项目'),
        el('span', {}, w.dateLabel || w.year || '')
      );
      card.append(
        head,
        el('h2', {}, w.title),
        el('p', { class: 'work-role' }, `${w.subtitle} ｜ 角色：${w.role}`),
        el('p', { class: 'work-tagline' }, w.tagline || ''),
        el('p', { class: 'work-desc' }, w.description || '')
      );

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
          const a = el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' });
          a.append(l.label + ' ', el('span', { class: 'arrow' }, '↗'));
          linksRow.append(a);
        });
        foot.append(linksRow);
      }
      card.append(foot);
      listWrap.append(card);
    }
  }

  /* ───────── 关于与文字博客页（Notion Database 风格 + 正文阅读器） ───────── */
  let blogCat = '全部';
  let blogQuery = '';
  let currentPosts = [];
  let activePostIdx = -1;

  const DOC_ICON_SVG = `<svg class="notion-doc-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.5h5.2L12.5 5.8V13.5H4V2.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 2.5V6h3.5" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

  function catClass(cat) {
    if (cat === '小说') return 'cat-novel';
    if (cat === '书评与随笔') return 'cat-essay';
    return 'cat-poem';
  }

  function renderMarkdownBody(container, text, isPoem) {
    container.replaceChildren();
    container.classList.toggle('is-poem', isPoem);
    const blocks = String(text || '').split(/\n{2,}/);
    for (const raw of blocks) {
      const b = raw.trim();
      if (!b) continue;
      if (/^#{1,3}\s+/.test(b)) {
        container.append(el('h3', {}, b.replace(/^#{1,3}\s+/, '')));
      } else if (/^>\s?/.test(b)) {
        container.append(el('blockquote', {}, b.replace(/^>\s?/gm, '')));
      } else {
        container.append(el('p', {}, b));
      }
    }
  }

  function openReader(idx) {
    const modal = document.querySelector('[data-reader-modal]');
    const post = currentPosts[idx];
    if (!modal || !post) return;
    activePostIdx = idx;

    const meta = document.querySelector('[data-reader-meta]');
    if (meta) {
      meta.replaceChildren(
        el('span', { class: `n-pill ${catClass(post.category)}` }, post.category),
        el('span', { class: `n-status${post.status.includes('已发表') ? ' is-pub' : post.status.includes('未') ? ' is-wip' : ''}` }, post.status),
        el('span', {}, `${post.chars.toLocaleString()} 字`)
      );
    }

    const titleEl = document.querySelector('[data-reader-title]');
    if (titleEl) titleEl.textContent = post.title;

    const bodyEl = document.querySelector('[data-reader-body]');
    if (bodyEl) renderMarkdownBody(bodyEl, post.body, post.category === '诗歌');

    const foot = document.querySelector('[data-reader-foot]');
    if (foot) {
      foot.replaceChildren();
      const prev = el('button', { type: 'button', class: 'reader-nav-btn' }, idx > 0 ? `← ${currentPosts[idx - 1].title}` : '← 已是第一篇');
      prev.disabled = idx <= 0;
      prev.addEventListener('click', () => openReader(idx - 1));

      const next = el('button', { type: 'button', class: 'reader-nav-btn' }, idx < currentPosts.length - 1 ? `${currentPosts[idx + 1].title} →` : '已是最后一篇 →');
      next.disabled = idx >= currentPosts.length - 1;
      next.addEventListener('click', () => openReader(idx + 1));

      foot.append(prev, next);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const scroller = modal.querySelector('.reader-scroll');
    if (scroller) scroller.scrollTop = 0;
  }

  function closeReader() {
    const modal = document.querySelector('[data-reader-modal]');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function renderBlogTable() {
    const allPosts = window.POSTS || [];
    const tabsWrap = document.querySelector('[data-blog-tabs]');
    const rowsWrap = document.querySelector('[data-blog-rows]');
    const countEl = document.querySelector('[data-blog-count]');
    if (!tabsWrap || !rowsWrap) return;

    const cats = ['全部', '小说', '书评与随笔'];
    tabsWrap.replaceChildren();
    for (const c of cats) {
      const btn = el('button', {
        type: 'button',
        class: `notion-tab${c === blogCat ? ' active' : ''}`,
        role: 'tab',
        'aria-selected': String(c === blogCat),
      }, c);
      btn.addEventListener('click', () => {
        blogCat = c;
        renderBlogTable();
      });
      tabsWrap.append(btn);
    }

    const q = blogQuery.trim().toLowerCase();
    currentPosts = allPosts.filter(p => {
      if (blogCat !== '全部' && p.category !== blogCat) return false;
      if (q && !p.title.toLowerCase().includes(q)) return false;
      return true;
    });

    if (countEl) countEl.textContent = `${currentPosts.length} 篇`;

    rowsWrap.replaceChildren();
    if (!currentPosts.length) {
      const tr = el('tr');
      const td = el('td', { colspan: '4', class: 'notion-empty' }, '没有匹配的篇目');
      tr.append(td);
      rowsWrap.append(tr);
      return;
    }

    currentPosts.forEach((p, idx) => {
      const tr = el('tr', { class: 'notion-row', tabindex: '0' });

      const tdTitle = el('td');
      const cell = el('div', { class: 'notion-title-cell' });
      cell.innerHTML = DOC_ICON_SVG;
      cell.append(
        el('span', { class: 'notion-post-title' }, p.title),
        el('span', { class: 'notion-open-pill' }, '阅读 ↗')
      );
      tdTitle.append(cell);

      const tdCat = el('td');
      tdCat.append(el('span', { class: `n-pill ${catClass(p.category)}` }, p.category));

      const tdStatus = el('td');
      const stCls = p.status.includes('已发表') ? ' is-pub' : p.status.includes('未') ? ' is-wip' : '';
      tdStatus.append(el('span', { class: `n-status${stCls}` }, p.status));

      const tdChars = el('td', { class: 'col-chars' }, `${p.chars.toLocaleString()} 字`);

      tr.append(tdTitle, tdCat, tdStatus, tdChars);
      tr.addEventListener('click', () => openReader(idx));
      tr.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openReader(idx);
        }
      });
      rowsWrap.append(tr);
    });
  }

  function renderAbout() {
    const ab = SITE.about || {};
    const prose = document.querySelector('[data-about-prose]');
    if (prose) {
      prose.replaceChildren();
      (ab.paragraphs || []).forEach(p => prose.append(el('p', {}, p)));
    }

    const cWrap = document.querySelector('[data-about-contact]');
    if (cWrap) {
      cWrap.replaceChildren();
      if (SITE.links && SITE.links.email) {
        cWrap.append(el('a', { href: `mailto:${SITE.links.email}` }, SITE.links.email));
      }
      if (SITE.links && SITE.links.feishu) {
        cWrap.append(el('a', { href: SITE.links.feishu, target: '_blank', rel: 'noopener noreferrer' }, '飞书作品集 ↗'));
      }
      if (SITE.links && SITE.links.github) {
        cWrap.append(el('a', { href: SITE.links.github, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub ↗'));
      }
    }

    const hlWrap = document.querySelector('[data-about-highlights]');
    if (hlWrap) {
      hlWrap.replaceChildren();
      for (const h of (ab.highlights || [])) {
        const cell = el('div', { class: 'about-hl-cell' });
        const top = el('div', { class: 'about-hl-top' });
        top.append(
          el('span', { class: 'about-hl-label' }, h.label),
          el('span', { class: 'about-hl-metric' }, h.metric)
        );
        cell.append(top, el('p', { class: 'about-hl-detail' }, h.detail));
        hlWrap.append(cell);
      }
    }

    const searchInput = document.querySelector('[data-blog-search]');
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', e => {
        blogQuery = e.target.value || '';
        renderBlogTable();
      });
    }

    const modal = document.querySelector('[data-reader-modal]');
    const closeBtn = document.querySelector('[data-reader-close]');
    if (modal && !modal.dataset.bound) {
      modal.dataset.bound = '1';
      modal.addEventListener('click', e => { if (e.target === modal) closeReader(); });
      if (closeBtn) closeBtn.addEventListener('click', closeReader);
      window.addEventListener('keydown', e => { if (e.key === 'Escape') closeReader(); });
    }

    renderBlogTable();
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
    let pinnedNode = null; // 点击锁定机制：锁定后鼠标经过其他轴不再切换

    const lensK = lens.querySelector('.lens-kicker');
    const lensT = lens.querySelector('.lens-title');
    const lensM = lens.querySelector('.lens-meta');
    const lensMore = lens.querySelector('.lens-more');
    const lensClose = lens.querySelector('.lens-close');

    function setLens(kicker, title, meta, more, on = true, pinned = false) {
      lensK.textContent = kicker;
      lensT.textContent = title;
      lensM.textContent = meta;
      lensMore.hidden = !more;
      if (more) {
        lensMore.href = more;
        lensMore.replaceChildren(`去「${ROUTE_LABEL[more] || '详情'}」看更多 `, el('span', { class: 'arrow' }, '→'));
      }
      lens.classList.toggle('on', on);
      lens.classList.toggle('pinned', pinned);
      if (lensClose) lensClose.textContent = pinned ? '已锁定 · 解锁 ×' : '重置';
    }

    function resetLens() {
      setLens(
        '详情',
        '把鼠标移到时间轴上，或者点选任意一条。',
        '上面是近几年的求学和工作阶段，下面是工作之外一直在做的事。',
        null,
        false,
        false
      );
    }

    function clear(force = false) {
      if (pinnedNode && !force) return;
      pinnedNode = null;
      svg.classList.remove('dim');
      svg.querySelectorAll('.on, .lit').forEach(n => n.classList.remove('on', 'lit'));
      resetLens();
    }

    function highlight(lit, onNode, kicker, title, meta, more, pin = false) {
      svg.classList.remove('dim');
      svg.querySelectorAll('.on, .lit').forEach(n => n.classList.remove('on', 'lit'));
      svg.classList.add('dim');
      lit.forEach(n => n.classList.add('lit'));
      onNode.classList.add('on');
      if (pin) pinnedNode = onNode;
      setLens(kicker, title, meta, more, true, Boolean(pinnedNode));
    }

    function bindInteractive(node, showPreview, showPin, label) {
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      if (label) node.setAttribute('aria-label', label);

      // 未锁定时悬停预览；一旦点击锁定，鼠标移过其他条目绝不打断
      node.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse' && !pinnedNode) showPreview();
      });

      node.addEventListener('focus', () => {
        if (!pinnedNode) showPreview();
      });

      node.addEventListener('click', e => {
        e.stopPropagation();
        if (pinnedNode === node) {
          clear(true);
        } else {
          showPin();
        }
      });

      node.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (pinnedNode === node) clear(true);
          else showPin();
        } else if (e.key === 'Escape') {
          clear(true);
        }
      });
    }

    lensClose.addEventListener('click', () => clear(true));
    svg.addEventListener('click', () => clear(true));
    svg.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && !pinnedNode) clear(false);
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
      const X0 = compact ? 16 : 210;
      const X1 = W - (compact ? 18 : 32);
      const TOP = compact ? 54 : 46;
      const LANE = compact ? 60 : 50;
      const AXIS_GAP = compact ? 42 : 34;
      const V_GAP = compact ? 48 : 40;
      const V_STEP = compact ? 30 : 28;

      svg.replaceChildren();
      clear(true);
      items = [];

      // ── 建筑版画肌理图案定义（斜线蚀刻 / 微点阵 / 双斜纹高光） ──
      const defs = svgEl('defs');

      // 1. 鼠尾草绿 · 45° 纤细斜向蚀刻排线（求学阶段）
      const pSage = svgEl('pattern', { id: 'pat-sage', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
      pSage.append(svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 7, stroke: 'var(--tone-sage)', 'stroke-width': 1.4, opacity: 0.52 }));
      defs.append(pSage);

      // 2. 暖赭 · 精致点阵肌理（XR 阶段）
      const pOchre = svgEl('pattern', { id: 'pat-ochre', width: 6, height: 6, patternUnits: 'userSpaceOnUse' });
      pOchre.append(svgEl('circle', { cx: 2, cy: 2, r: 1.15, fill: 'var(--tone-ochre)', opacity: 0.6 }));
      pOchre.append(svgEl('circle', { cx: 5, cy: 5, r: 0.85, fill: 'var(--tone-ochre)', opacity: 0.35 }));
      defs.append(pOchre);

      // 3. 陶土橙 · 精细反向双排线（当前进行中阶段）
      const pTerra = svgEl('pattern', { id: 'pat-terracotta', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-45)' });
      pTerra.append(svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'var(--tone-terracotta)', 'stroke-width': 1.8, opacity: 0.65 }));
      defs.append(pTerra);

      // 4. 烟蓝 · 竖向建筑细线（备用）
      const pSlate = svgEl('pattern', { id: 'pat-slate', width: 5, height: 5, patternUnits: 'userSpaceOnUse' });
      pSlate.append(svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 5, stroke: 'var(--tone-slate)', 'stroke-width': 1.2, opacity: 0.5 }));
      defs.append(pSlate);

      svg.append(defs);

      const tStart = utc(LIFE.start || '2020-01-01').getTime();
      const tEnd = Date.now();
      const xOf = d => Math.round(X0 + clamp((d.getTime() - tStart) / (tEnd - tStart), 0, 1) * (X1 - X0));

      const rangeEl = document.querySelector('[data-tl-range]');
      if (rangeEl) rangeEl.textContent = `${new Date(tStart).getUTCFullYear()} — 今`;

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

      layers.now.append(svgEl('line', { class: 'tl-today-line', x1: X1, y1: TOP - 20, x2: X1, y2: axisY }));
      layers.now.append(svgEl('circle', { class: 'tl-now-dot', cx: X1, cy: TOP - 22, r: 3.5 }));
      layers.now.append(svgEl('text', { class: 'tl-now-label', x: X1 - 7, y: TOP - 28, 'text-anchor': 'end' }, 'NOW'));

      chapters.forEach((ch, i) => {
        const y = TOP + i * LANE;
        const x1 = xOf(ch.startDate);
        const x2 = ch.endDate ? xOf(ch.endDate) : X1;
        const barW = Math.max(22, x2 - x1);
        const toneKey = ch.tone || (ch.endDate ? DEFAULT_TONES[i % DEFAULT_TONES.length] : 'terracotta');
        const strokeColor = TONE_VAR[toneKey] || 'var(--accent)';
        const patId = ['sage', 'ochre', 'terracotta', 'slate'].includes(toneKey) ? `pat-${toneKey}` : 'pat-terracotta';

        const g = svgEl('g', { class: 'ch' });
        const leafNodes = [];

        g.append(svgEl('rect', { class: 'tl-hit', x: compact ? x1 : 0, y: y - 16, width: compact ? barW : X1, height: 34 }));
        if (compact) {
          g.append(svgEl('text', { class: 'ch-name', x: x1, y: y - 14 }, ch.name));
        } else {
          g.append(svgEl('text', { class: 'ch-name', x: X0 - 18, y: y + 4, 'text-anchor': 'end' }, ch.name));
          g.append(svgEl('text', { class: 'ch-span', x: X0 - 18, y: y + 18, 'text-anchor': 'end' }, ch.span || ''));
        }

        // 双层建筑肌理条：底层柔和淡色 + 上层版画纹理 + 精细描边 + 左右端点刻度线
        g.append(svgEl('rect', {
          class: 'ch-bar-bg',
          x: x1,
          y: y - 6,
          width: barW,
          height: 13,
          fill: strokeColor,
          opacity: 0.14,
        }));
        g.append(svgEl('rect', {
          class: 'ch-bar-pat',
          x: x1,
          y: y - 6,
          width: barW,
          height: 13,
          fill: `url(#${patId})`,
          stroke: strokeColor,
          'stroke-width': 1.35,
        }));
        // 左端建筑刻度锚点
        g.append(svgEl('line', { class: 'ch-cap', x1: x1, y1: y - 9, x2: x1, y2: y + 10, stroke: strokeColor }));
        if (ch.endDate) {
          g.append(svgEl('line', { class: 'ch-cap', x1: x1 + barW, y1: y - 9, x2: x1 + barW, y2: y + 10, stroke: strokeColor }));
        } else {
          // 进行中的阶段右端配一个精致实心呼吸点
          g.append(svgEl('circle', { cx: x1 + barW, cy: y + 0.5, r: 3.2, fill: strokeColor }));
        }

        layers.rows.append(g);
        items.push({ node: g, delay: 90 + i * 110 });

        const leaves = ch.leaves || [];
        leaves.forEach((lf, j) => {
          const frac = (j + 1) / (leaves.length + 1);
          const lx = Math.round(x1 + barW * frac);
          const lg = svgEl('g', { class: 'ch-leaf' });
          lg.append(svgEl('rect', { class: 'tl-hit', x: lx - 12, y: y - 28, width: 24, height: 24 }));
          lg.append(svgEl('line', { class: 'leaf-stem', x1: lx, y1: y - 6, x2: lx, y2: y - 16 }));
          lg.append(svgEl('circle', { class: 'leaf-ring', cx: lx, cy: y - 19, r: 4.2 }));
          lg.append(svgEl('circle', { class: 'leaf-core', cx: lx, cy: y - 19, r: 1.6 }));
          layers.leaves.append(lg);
          leafNodes.push(lg);
          items.push({ node: lg, delay: 170 + i * 110 + j * 55 });

          bindInteractive(
            lg,
            () => highlight([g, lg], lg, `${ch.name} · ${lf.year || ''}`, lf.title, lf.text, ch.more, false),
            () => highlight([g, lg], lg, `${ch.name} · ${lf.year || ''}`, lf.title, lf.text, ch.more, true),
            `${ch.name}：${lf.title}`
          );
        });

        bindInteractive(
          g,
          () => highlight([g, ...leafNodes], g, ch.span || '阶段经历', ch.name, ch.blurb || '', ch.more, false),
          () => highlight([g, ...leafNodes], g, ch.span || '阶段经历', ch.name, ch.blurb || '', ch.more, true),
          `${ch.name}（${ch.span || ''}）`
        );
      });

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
          () => highlight([vg, ...rec.marks], vg, '平时', v.title || v.label, v.text || '', v.more, false),
          () => highlight([vg, ...rec.marks], vg, '平时', v.title || v.label, v.text || '', v.more, true),
          `长期实践：${v.title || v.label}`
        );
      });

      // 重要时刻：精致菱形星芒印记
      marks.forEach((m, i) => {
        const rec = vineMap.get(m.vine);
        if (!rec) return;
        const d = utc(m.date);
        const x = xOf(d);
        const mg = svgEl('g', { class: 'tl-mark-g' });
        mg.append(svgEl('circle', { class: 'tl-hit', cx: x, cy: rec.y, r: 14 }));
        mg.append(svgEl('rect', {
          class: 'tl-mark',
          x: x - 4.5,
          y: rec.y - 4.5,
          width: 9,
          height: 9,
          rx: 1.2,
          transform: `rotate(45 ${x} ${rec.y})`,
        }));
        layers.marks.append(mg);
        rec.marks.push(mg);
        items.push({ node: mg, delay: 460 + i * 70 });

        bindInteractive(
          mg,
          () => highlight([rec.node, mg], mg, fmtZhDate(d), m.title, m.text || '', null, false),
          () => highlight([rec.node, mg], mg, fmtZhDate(d), m.title, m.text || '', null, true),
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
      show() { if (!lastW) build(true); },
      replay() { build(true); },
    };
  }

  /* ───────── Hash 路由 ───────── */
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
