/* app.js — 渲染与交互（数据驱动、无框架） */
(function () {
  'use strict';
  const D = window.SITE_DATA;

  function $(id) { return document.getElementById(id); }

  function render() {
    // 快速入口
    $('quick-grid').innerHTML = D.quickLinks.map(l =>
      `<a class="quick-card" href="${l.href}"><span class="quick-icon" aria-hidden="true">${l.icon}</span><span>${l.label}</span></a>`
    ).join('');

    // 指标卡
    $('stat-cards').innerHTML = D.stats.map(s =>
      `<div class="stat-card"><strong>${s.num}</strong><span>${s.label}</span></div>`
    ).join('');

    // 学院
    $('college-grid').innerHTML = D.colleges.map(c =>
      `<article class="college-card" style="--hue:${c.hue}">
        <div class="college-top" aria-hidden="true"></div>
        <h3>${c.name}</h3>
        <p class="pos">${c.pos}</p>
        <p class="desc">${c.desc}</p>
        <a class="btn btn-outline" href="#colleges-more">查看详情（演示）</a>
      </article>`
    ).join('');

    // 校园文化（横向滚动）
    $('culture-track').innerHTML = D.cultures.map(c =>
      `<article class="culture-card" style="--hue:${c.hue}">
        <h3>${c.title}</h3>
        <p>${c.sub}</p>
      </article>`
    ).join('');

    renderNewsList('news');
  }

  function renderNewsList(kind) {
    const data = kind === 'news' ? D.news : D.notices;
    $('news-list').innerHTML = data.map(n =>
      `<a class="news-card" href="#news-item" aria-label="${n.title}">
        <time datetime="${n.date}">${n.date}</time>
        <span class="tag">${n.cat}</span>
        <h3>${n.title}</h3>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`
    ).join('') + (kind === 'news' ? '' : '');
  }

  /* ---- 顶部吸顶状态 ---- */
  function initState() {
    const topbar = $('topbar');
    window.addEventListener('scroll', () => {
      topbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* ---- 移动端汉堡 ---- */
  function initMenu() {
    const btn = $('btn-menu'), menu = $('mobile-menu');
    btn.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '✕' : '☰';
    });
    menu.addEventListener('click', e => {
      if (e.target.tagName === 'A') { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.textContent = '☰'; }
    });
  }

  /* ---- 新闻/通知标签切换 ---- */
  function initTabs() {
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderNewsList(tab.dataset.tab);
      });
    });
  }

  /* ---- 搜索面板 ---- */
  function initSearch() {
    const btn = $('btn-search'), overlay = $('search-overlay'), input = $('search-input'), close = $('search-close');
    btn.addEventListener('click', () => {
      overlay.hidden = false;
      input.focus();
    });
    close.addEventListener('click', () => { overlay.hidden = true; });
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.hidden = true; });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !overlay.hidden) overlay.hidden = true;
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') alert('演示搜索：请输入关键词后回车（本页面为演示站点）。');
    });
  }

  /* ---- 返回顶部 ---- */
  function initBackTop() {
    const btn = $('back-top');
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
  }

  /* ---- Hero 轮播（纯前端，简单循环）---- */
  function initHero() {
    const slides = D.heroSlides;
    let i = 0;
    const h1 = document.querySelector('.hero-content h1');
    const sub = document.querySelector('.hero-sub');
    if (slides.length < 2) return;
    setInterval(() => {
      i = (i + 1) % slides.length;
      h1.innerHTML = slides[i].title;
      sub.textContent = slides[i].note;
    }, 6000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    render();
    initState();
    initMenu();
    initTabs();
    initSearch();
    initBackTop();
    initHero();
  });
})();
