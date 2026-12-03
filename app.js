(() => {
  'use strict';

  const THEME_KEY = 'yc-theme';
  const LANG_KEY = 'yc-lang';
  const STARS_CACHE_KEY = 'yc-gh-stars-v3';
  const STARS_TTL_MS = 15 * 60 * 1000;
  const GITHUB_USER = 'yihongchen772-alt';
  const EXTRA_PUBLIC_REPOS = ['Er1k99/IsaacLab-Factory'];

  const TRANSLATIONS = {
    en: {
      skip: 'Skip to content',
      'nav.work': 'Work',
      'hero.eyebrow': 'National University of Singapore',
      'hero.lead': 'Engineering student and software builder. I make local-first desktop apps, developer CLIs, and reinforcement learning controllers for real hardware.',
      'work.label': 'Selected Work',
      'tf.meta': 'Developer CLI · npm v0.4.1',
      'tf.desc': 'Local token-waste auditor and active guardrail suite for Claude Code, Antigravity, Codex, Gemini CLI, OpenCode, and Cursor. Reads local logs deterministically to diagnose context bloat, trims verbose tool output via PreToolUse hooks, blocks expired-cache misfires, and exposes a zero-dependency Stdio MCP server.',
      'tf.s1': 'AI clients',
      'tf.s2': 'Local, zero network',
      'tf.s3': 'LLM API cost',
      copy: 'Copy',
      copiedPrefix: 'Copied ',
      'cpLocal.meta': 'Desktop App · v2.3.2',
      'cpLocal.desc': 'Local-first desktop application for campus recruiting on macOS and Windows. Parses recruiting emails into an interview calendar, autofills multi-page application forms, and tracks stages in a local board — free, no account, all data stored on your machine.',
      'cpLocal.k1': 'Mail sync',
      'cpLocal.v1': 'IMAP → calendar, reversible',
      'cpLocal.k2': 'Autofill',
      'cpLocal.v2': 'Built-in browser + Chrome/Edge ext',
      'cpLocal.k3': 'Stack',
      'link.website': 'Website',
      'link.releases': 'Releases',
      'link.live': 'Live',
      'pend.meta': 'RL & Control · Acrome Hardware',
      'pend.desc': "NUS Master's project deploying continuous-action PPO policies on a real Acrome cart–pole inverted pendulum at 250 Hz (Raspberry Pi, Simulink + Embedded Coder). Built on closed-loop identification and a hardware-calibrated simulator, improving peak sensitivity and sensor-offset centring over the supplied LQR.",
      'pend.figTitle': '±20 mrad sensor offset · cart position',
      'pend.st1': 'Peak |S|',
      'pend.st2': 'Offset centring',
      'pend.st3': 'Push recovery',
      'isaac.meta': 'Robotic Manipulation · Isaac Lab',
      'isaac.desc': 'Standalone Isaac Lab task (Isaac-Factory-PegInsert-Local-Direct-v0) for GPU-parallel Franka 8 mm peg-in-hole insertion with 6D end-effector pose delta control. Benchmarks PPO (MLP, GRU, LSTM, Transformer), SAC, TD3, and scripted/RRT classical baselines.',
      'isaac.figTitle': 'Franka 8 mm peg-in-hole · 6D pose delta',
      'isaac.st1': 'Task',
      'isaac.st2': 'Control',
      'isaac.st3': 'Policies',
      'me5106.meta': 'Signal Processing · NUS ME5106',
      'me5106.desc': 'Controlled acoustic band-splitting study for LPBF laser power and scan speed prediction. Shows that adaptive Empirical Wavelet Transform gains stem from isolating an intrinsic 55.5 kHz measurement-chain spectral trough (379/380 splits), which a fixed 55.5 kHz split matches statistically.',
      'me5106.figTitle': 'LPBF acoustic spectrum · 0–120 kHz',
      'me5106.st1': 'Fixed 55.5 kHz',
      'me5106.st2': 'Adaptive EWT',
      'me5106.st3': 'vs 40 kHz',
      'more.label': 'More Repositories',
      'cpWeb.desc': 'Web tracker for campus recruiting pipelines and candidate role scoring (Next.js 16, PostgreSQL, Prisma).',
      'aim.desc': 'Tactical FPS aim trainer in Unity 6 & C# with counter-strafing physics, recoil patterns, five drill modes, and 89 unit tests.',
      'footer.affil': 'National University of Singapore',
      'footer.note': 'All listed projects are public repositories on GitHub.',
      'footer.top': 'Top ↑',
    },
    zh: {
      skip: '跳至主要内容',
      'nav.work': '作品',
      'hero.eyebrow': '新加坡国立大学 (NUS)',
      'hero.lead': '工程硕士生与软件开发者，专注本地优先桌面应用、开发者命令行工具，以及真实硬件上的强化学习控制。',
      'work.label': '精选作品',
      'tf.meta': '开发者 CLI · npm v0.4.1',
      'tf.desc': '面向 Claude Code、Antigravity、Codex、Gemini CLI、OpenCode 与 Cursor 的本地 Token 浪费审计与主动防护套件。基于本地日志确定性诊断上下文膨胀，通过 PreToolUse Hook 精简冗长工具输出，拦截缓存失效后的误发送，并内置零依赖 Stdio MCP 服务。',
      'tf.s1': '支持客户端',
      'tf.s2': '纯本地 · 零联网',
      'tf.s3': '大模型调用费',
      copy: '复制',
      copiedPrefix: '已复制 ',
      'cpLocal.meta': '桌面应用 · v2.3.2',
      'cpLocal.desc': '面向秋招的本地单机桌面软件（macOS / Windows）。读取招聘邮件自动排进日历，一键填写多页网申表单，并在本地看板记录投递进展——免费、无需账号，数据仅存在你的电脑上。',
      'cpLocal.k1': '邮件同步',
      'cpLocal.v1': 'IMAP 自动排进日历，可撤销',
      'cpLocal.k2': '网申填写',
      'cpLocal.v2': '内置浏览器 + Chrome / Edge 插件',
      'cpLocal.k3': '技术栈',
      'link.website': '介绍页',
      'link.releases': '下载版本',
      'link.live': '在线访问',
      'pend.meta': '强化学习 · Acrome 实物硬件',
      'pend.desc': 'NUS 硕士课题：在真实 Acrome 倒立摆（Raspberry Pi，250 Hz，Simulink + Embedded Coder）上部署连续动作 PPO 策略。基于闭环系统辨识与硬件校准仿真，在峰值灵敏度与传感器偏置回中表现上优于原厂 LQR。',
      'pend.figTitle': '±20 mrad 传感器偏置实机测试 · 小车位移',
      'pend.st1': '峰值灵敏度 |S|',
      'pend.st2': '偏置回中误差',
      'pend.st3': '扰动恢复时间',
      'isaac.meta': '机械臂操作 · Isaac Lab',
      'isaac.desc': '独立封装的 Isaac Lab 机械臂插孔任务（Franka 8 mm 轴孔装配，GPU 并行仿真），横向对比 PPO（MLP/GRU/LSTM/Transformer）、SAC、TD3 与 RRT 经典基线。',
      'isaac.figTitle': 'Franka 8 mm 轴孔装配 · 6D 末端位姿增量',
      'isaac.st1': '任务场景',
      'isaac.st2': '动作空间',
      'isaac.st3': '对照算法',
      'me5106.meta': '信号处理 · NUS ME5106',
      'me5106.desc': '针对 LPBF 激光功率与扫描速度预测的声学分带对照实验。证明自适应 EWT 的提升源自识别测量链固有的 55.5 kHz 谱谷（380 折中 379 折收敛至同一边界），将边界固定在 55.5 kHz 即可达到统计等效精度。',
      'me5106.figTitle': 'LPBF 声学频谱 · 0–120 kHz',
      'me5106.st1': '固定 55.5 kHz',
      'me5106.st2': '自适应 EWT',
      'me5106.st3': '对比 40 kHz',
      'more.label': '其他公开仓库',
      'cpWeb.desc': '云端秋招投递追踪与岗位打分 Web 应用（Next.js 16、PostgreSQL、Prisma）。',
      'aim.desc': '使用 Unity 6 与 C# 编写的战术射击练枪软件，包含急停物理、弹道后坐力、五种训练模式与 89 个单元测试。',
      'footer.affil': '新加坡国立大学 (NUS)',
      'footer.note': '以上项目均为 GitHub 公开仓库。',
      'footer.top': '返回顶部 ↑',
    },
  };

  let currentLang = 'en';
  let toastTimer = null;

  /* Sticky Nav Border on Scroll */
  const nav = document.getElementById('site-nav');
  if (nav) {
    const syncNav = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });
  }

  /* Theme Management */
  const themeBtn = document.getElementById('theme-toggle');

  function getActiveTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      themeBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {}
    }
  }

  applyTheme(getActiveTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(getActiveTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_KEY);
      } catch (err) {}
      if (!saved) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
    }
  }

  /* Language Management (EN / 中文) */
  const langToggle = document.getElementById('lang-toggle');
  const langOpts = document.querySelectorAll('[data-lang-opt]');

  function applyLanguage(lang, persist) {
    const safeLang = lang === 'zh' ? 'zh' : 'en';
    currentLang = safeLang;
    document.documentElement.lang = safeLang === 'zh' ? 'zh-CN' : 'en';

    const dict = TRANSLATIONS[safeLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    langOpts.forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === safeLang);
    });

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, safeLang);
      } catch (e) {}
    }
  }

  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'zh' || savedLang === 'en') {
      applyLanguage(savedLang, false);
    }
  } catch (e) {}

  if (langToggle) {
    langToggle.addEventListener('click', (e) => {
      const targetOpt = e.target.closest('[data-lang-opt]');
      const nextLang = targetOpt
        ? targetOpt.getAttribute('data-lang-opt')
        : currentLang === 'en'
          ? 'zh'
          : 'en';
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  }

  /* Copy-to-Clipboard & Quiet Toast */
  const toast = document.getElementById('copy-toast');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 1800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await copyText(text);
        btn.classList.add('is-copied');
        showToast((TRANSLATIONS[currentLang].copiedPrefix || 'Copied ') + text);
        setTimeout(() => btn.classList.remove('is-copied'), 1500);
      } catch (err) {
        showToast(text);
      }
    });
  });

  /* Subtle Scroll Reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if (document.documentElement.classList.contains('js-reveal') && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* Live GitHub Star Hydration (Static Fallback Always Rendered) */
  function applyStarCounts(starMap) {
    document.querySelectorAll('[data-repo-stars]').forEach((el) => {
      const repo = el.getAttribute('data-repo-stars');
      if (repo && typeof starMap[repo] === 'number') {
        el.textContent = String(starMap[repo]);
      }
    });
  }

  async function hydrateGitHubStars() {
    try {
      const cachedRaw = sessionStorage.getItem(STARS_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < STARS_TTL_MS && cached.stars) {
          applyStarCounts(cached.stars);
          return;
        }
      }
    } catch (e) {}

    const stars = {};
    const headers = { Accept: 'application/vnd.github+json' };

    await Promise.allSettled([
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`, { headers })
        .then((res) => (res.ok ? res.json() : null))
        .then((repos) => {
          if (!Array.isArray(repos)) return;
          repos.forEach((r) => {
            if (r && typeof r.name === 'string' && typeof r.stargazers_count === 'number') {
              stars[r.name] = r.stargazers_count;
              stars[`${GITHUB_USER}/${r.name}`] = r.stargazers_count;
            }
          });
        }),
      ...EXTRA_PUBLIC_REPOS.map((fullName) =>
        fetch(`https://api.github.com/repos/${fullName}`, { headers })
          .then((res) => (res.ok ? res.json() : null))
          .then((repo) => {
            if (repo && typeof repo.stargazers_count === 'number') {
              stars[fullName] = repo.stargazers_count;
            }
          })
      ),
    ]);

    if (Object.keys(stars).length > 0) {
      applyStarCounts(stars);
      try {
        sessionStorage.setItem(STARS_CACHE_KEY, JSON.stringify({ ts: Date.now(), stars }));
      } catch (e) {}
    }
  }

  hydrateGitHubStars();
})();
