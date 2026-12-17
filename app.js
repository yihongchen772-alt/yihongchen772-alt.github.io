// 个人网站的一点点交互：中英文、深浅色、顶栏毛玻璃、手机状态栏的时间、复制命令、卡片浮现。
(() => {
  'use strict';
  const root = document.documentElement;
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* 隐私模式下存不了，忽略 */ } };
  const saved = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 中英文 ----------
  const titles = { zh: '陈奕宏 · 运动控制与机器人学习', en: 'Yihong Chen · Motion control & robot learning' };
  function setLang(lang, remember) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = titles[lang];
    document.querySelectorAll('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    if (remember) save('lang', lang);
  }
  document.querySelectorAll('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang, true)));
  setLang(root.dataset.lang === 'en' ? 'en' : 'zh', false);

  // ---------- 深浅色：默认跟系统，点过按钮就记住 ----------
  const setTheme = (theme, remember) => { root.dataset.theme = theme; if (remember) save('theme', theme); };
  const flip = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  document.querySelectorAll('#theme, [data-toggle-theme]').forEach((b) => b.addEventListener('click', flip));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!saved('theme')) setTheme(e.matches ? 'dark' : 'light', false);
  });

  // ---------- 顶栏：滚动后变毛玻璃 ----------
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 手机：状态栏显示现在的时间，灵动岛里 QTimer 在倒计时 ----------
  const clock = document.getElementById('clock');
  const countdown = document.getElementById('countdown');
  const pad = (n) => String(n).padStart(2, '0');
  let left = 2 * 3600 + 14 * 60 + 8;
  function tick() {
    const now = new Date();
    const h = root.dataset.lang === 'en' ? (now.getHours() % 12 || 12) : now.getHours();
    clock.textContent = h + ':' + pad(now.getMinutes());
    left = left > 0 ? left - 1 : 5 * 3600;
    countdown.textContent = Math.floor(left / 3600) + ':' + pad(Math.floor((left % 3600) / 60)) + ':' + pad(left % 60);
  }
  tick();
  setInterval(tick, 1000);

  // ---------- 点一下复制 npx tokenfat ----------
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
  }
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const text = b.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast((root.dataset.lang === 'zh' ? '已复制：' : 'Copied: ') + text);
    } catch (e) {
      showToast(text);
    }
  }));

  // ---------- 往下滚时卡片浮现 ----------
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // 要求减少动效时，视频停在第一帧
  if (reduceMotion) document.querySelectorAll('video').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
})();
