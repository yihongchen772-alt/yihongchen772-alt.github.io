(() => {
  'use strict';

  const THEME_KEY = 'yc-theme';
  const LANG_KEY = 'yc-lang';
  const STARS_CACHE_KEY = 'yc-gh-stars-v4';
  const STARS_TTL_MS = 15 * 60 * 1000;
  const GITHUB_USER = 'yihongchen772-alt';
  const EXTRA_PUBLIC_REPOS = ['Er1k99/IsaacLab-Factory'];

  const TRANSLATIONS = {
    en: {
      pageTitle: 'Yihong Chen — Engineering & Software',
      skip: 'Skip to content',
      'nav.work': 'Work',
      'nav.specs': 'Specs & More',
      'hero.eyebrow': 'National University of Singapore · Singapore',
      'hero.lead':
        'Engineering graduate student and software builder. Local-first desktop apps, developer CLIs, and reinforcement learning controllers for real hardware.',
      'work.label': 'Selected Work',
      'work.hint': 'Select Details on any card for engineering notes',
      'btn.details': 'Details',
      copy: 'Copy',
      copiedPrefix: 'Copied ',
      'tf.meta': 'Flagship CLI · npm v0.5.0',
      'tf.desc':
        'Deterministic local token-waste auditor and active guardrail suite for AI coding agents. Reads local session logs to diagnose context bloat, trims verbose tool output via PreToolUse hooks, blocks expired-cache misfires, and ships a zero-dependency Stdio MCP server.',
      'tf.s1': 'AI clients supported',
      'tf.s2': 'Local · zero network',
      'tf.s3': 'LLM API cost',
      'tf.clientsLabel': 'Audited & Guarded Clients',
      'cpLocal.meta': 'Desktop App · v2.3.2',
      'cpLocal.metric': 'Local-First',
      'cpLocal.pill': 'macOS & Win',
      'cpLocal.desc':
        'Local-first desktop app for campus recruiting. Parses recruiting emails into an interview calendar, autofills multi-page application forms, and tracks stages in a local board — free, no account, all data stays on disk.',
      'cpLocal.k1': 'Mail sync',
      'cpLocal.v1': 'IMAP → calendar, reversible',
      'cpLocal.k2': 'Autofill',
      'cpLocal.v2': 'Built-in browser + Chrome / Edge ext',
      'cpLocal.k3': 'Stack',
      'cpLocal.k4': 'Storage',
      'cpLocal.v4': 'Local disk · free, no account',
      'link.website': 'Website',
      'link.releases': 'Releases',
      'link.live': 'Live',
      'pend.meta': 'RL & Control · Acrome Hardware',
      'pend.pill': '±2 mm offset',
      'pend.desc':
        'NUS M.Sc. project deploying continuous-action PPO policies on a real Acrome cart–pole inverted pendulum (Raspberry Pi, Simulink + Embedded Coder), improving peak sensitivity and offset centring over supplied LQR.',
      'pend.figTitle': '±20 mrad sensor offset · cart position',
      'pend.st1': 'Peak |S|',
      'pend.st2': 'Offset centring',
      'pend.st3': 'Push recovery',
      'isaac.meta': 'Robotic Manipulation · Isaac Lab',
      'isaac.desc':
        'Standalone Isaac Lab task (Isaac-Factory-PegInsert-Local-Direct-v0) for GPU-parallel Franka 8 mm peg-in-hole insertion. Benchmarks PPO (MLP, GRU, LSTM, Transformer), SAC, TD3, and scripted/RRT classical baselines.',
      'isaac.figTitle': 'Franka 8 mm peg-in-hole · 6D pose delta',
      'isaac.st1': 'Task',
      'isaac.sv1': '8 mm peg-in-hole',
      'isaac.st2': 'Control',
      'isaac.sv2': '6D EE pose delta',
      'isaac.st3': 'Policies',
      'me5106.meta': 'Signal Processing · NUS ME5106',
      'me5106.pill': '379/380 EWT',
      'me5106.desc':
        'Controlled acoustic band-splitting study for LPBF laser power and scan speed prediction. Adaptive EWT gains trace to an intrinsic 55.5 kHz measurement-chain spectral trough that a fixed split matches statistically.',
      'me5106.figTitle': 'LPBF acoustic spectrum · 0–120 kHz',
      'me5106.st1': 'Fixed 55.5 kHz',
      'me5106.st2': 'Adaptive EWT',
      'me5106.st3': 'vs 40 kHz',
      'specs.label': 'Specifications & More',
      'specs.bgTitle': 'Background',
      'specs.bgBody':
        'M.Sc. engineering student at the National University of Singapore (NUS), based in Singapore. Building local-first desktop software, deterministic developer CLI & MCP tooling, real-time reinforcement learning controllers on embedded hardware, and acoustic signal-processing benchmarks.',
      'specs.stackTitle': 'Technical Stack',
      'specs.stLang': 'Languages',
      'specs.stApp': 'Desktop, Web & CLI',
      'specs.stAppItems': 'Electron · Next.js 16 · Prisma · PostgreSQL · Stdio MCP · Chrome / Edge Ext',
      'specs.stCtrl': 'Control, RL & DSP',
      'more.label': 'More Repositories',
      'cpWeb.desc':
        'Web tracker for campus recruiting pipelines and candidate role scoring (Next.js 16, PostgreSQL, Prisma).',
      'aim.desc':
        'Tactical FPS aim trainer in Unity 6 & C# with counter-strafing physics, recoil patterns, five drill modes, and 89 unit tests.',
      'sheet.notes': 'Engineering Highlights',
      'footer.affil': 'National University of Singapore',
      'footer.note': 'All listed projects are public repositories on GitHub.',
      'footer.repos': 'Repositories',
      'footer.top': 'Top ↑',
    },
    zh: {
      pageTitle: 'Yihong Chen — 工程与软件',
      skip: '跳至主要内容',
      'nav.work': '作品',
      'nav.specs': '规格与更多',
      'hero.eyebrow': '新加坡国立大学 (NUS) · 新加坡',
      'hero.lead':
        '工程硕士生与软件开发者。专注本地优先桌面软件、开发者命令行工具，以及部署在真实硬件上的强化学习控制。',
      'work.label': '精选作品',
      'work.hint': '点击任意卡片的「详情」查看架构与实测笔记',
      'btn.details': '详情',
      copy: '复制',
      copiedPrefix: '已复制 ',
      'tf.meta': '旗舰 CLI · npm v0.5.0',
      'tf.desc':
        '面向 AI 编程代理的本地 Token 浪费审计与主动防护套件。基于本地会话日志确定性诊断上下文膨胀，通过 PreToolUse Hook 裁剪冗长工具输出，拦截缓存失效后的误发送，并内置零依赖 Stdio MCP 服务。',
      'tf.s1': '支持 AI 客户端',
      'tf.s2': '纯本地 · 零联网',
      'tf.s3': '大模型调用费',
      'tf.clientsLabel': '覆盖审计与防护的客户端',
      'cpLocal.meta': '桌面应用 · v2.3.2',
      'cpLocal.metric': '纯本地单机',
      'cpLocal.pill': 'macOS & Win',
      'cpLocal.desc':
        '面向秋招的本地单机桌面软件。读取招聘邮件自动排进面试日历，一键填写多页网申表单，并在本地看板管理投递进度——免费、无需账号，数据完全保存在本机硬盘。',
      'cpLocal.k1': '邮件同步',
      'cpLocal.v1': 'IMAP 自动排进日历，可撤销',
      'cpLocal.k2': '网申填写',
      'cpLocal.v2': '内置浏览器 + Chrome / Edge 插件',
      'cpLocal.k3': '技术栈',
      'cpLocal.k4': '存储方式',
      'cpLocal.v4': '仅存本机 · 免费免账号',
      'link.website': '介绍页',
      'link.releases': '下载版本',
      'link.live': '在线访问',
      'pend.meta': '强化学习 · Acrome 实物硬件',
      'pend.pill': '±2 mm 回中',
      'pend.desc':
        'NUS 硕士课题：在真实 Acrome 倒立摆（Raspberry Pi，Simulink + Embedded Coder）上以 250 Hz 部署连续动作 PPO 策略，在峰值灵敏度与传感器偏置回中表现上优于原厂 LQR。',
      'pend.figTitle': '±20 mrad 传感器偏置实机测试 · 小车位移',
      'pend.st1': '峰值灵敏度 |S|',
      'pend.st2': '偏置回中误差',
      'pend.st3': '扰动恢复时间',
      'isaac.meta': '机械臂操作 · Isaac Lab',
      'isaac.desc':
        '独立封装的 Isaac Lab 机械臂插孔任务（Isaac-Factory-PegInsert-Local-Direct-v0），用于 GPU 并行 Franka 8 mm 轴孔装配，横向对比 PPO（MLP/GRU/LSTM/Transformer）、SAC、TD3 与 RRT 经典基线。',
      'isaac.figTitle': 'Franka 8 mm 轴孔装配 · 6D 末端位姿增量',
      'isaac.st1': '任务场景',
      'isaac.sv1': '8 mm 轴孔装配',
      'isaac.st2': '动作空间',
      'isaac.sv2': '6D 末端位姿增量',
      'isaac.st3': '对照算法',
      'me5106.meta': '信号处理 · NUS ME5106',
      'me5106.pill': '379/380 折',
      'me5106.desc':
        '针对 LPBF 激光功率与扫描速度预测的声学分带对照实验。证明自适应 EWT 的精度收益来自识别测量链固有的 55.5 kHz 谱谷，将分界固定于 55.5 kHz 即可达到统计等效表现。',
      'me5106.figTitle': 'LPBF 声学频谱 · 0–120 kHz',
      'me5106.st1': '固定 55.5 kHz',
      'me5106.st2': '自适应 EWT',
      'me5106.st3': '对比 40 kHz',
      'specs.label': '规格与更多',
      'specs.bgTitle': '背景',
      'specs.bgBody':
        '新加坡国立大学 (NUS) 工程硕士生，现居新加坡。聚焦本地优先桌面应用、确定性开发者 CLI 与 MCP 工具、嵌入式实时硬件上的强化学习控制，以及工业声学信号处理实验。',
      'specs.stackTitle': '技术栈',
      'specs.stLang': '编程语言',
      'specs.stApp': '桌面、Web 与 CLI',
      'specs.stAppItems': 'Electron · Next.js 16 · Prisma · PostgreSQL · Stdio MCP · Chrome / Edge 扩展',
      'specs.stCtrl': '控制、强化学习与信号处理',
      'more.label': '其他公开仓库',
      'cpWeb.desc':
        '云端秋招投递追踪与岗位打分 Web 应用（Next.js 16、PostgreSQL、Prisma）。',
      'aim.desc':
        '使用 Unity 6 与 C# 编写的战术射击练枪软件，包含急停物理、弹道后坐力、五种训练模式与 89 个单元测试。',
      'sheet.notes': '工程亮点与实测',
      'footer.affil': '新加坡国立大学 (NUS)',
      'footer.note': '以上项目均为 GitHub 公开仓库。',
      'footer.repos': '全部仓库',
      'footer.top': '返回顶部 ↑',
    },
  };

  /* 100% Authentic Project Detail Data for iOS Sheet */
  const SHEET_DATA = {
    tokenfat: {
      en: {
        eyebrow: 'Flagship CLI · npm v0.5.0 · MIT',
        title: 'tokenfat',
        summary:
          'Local forensic analyzer and active guardrail suite for AI coding agents — built to run deterministically on local session logs with zero network calls and zero LLM API fees.',
        metrics: [
          { v: '7', k: 'AI clients' },
          { v: '100%', k: 'Local · zero network' },
          { v: '$0', k: 'LLM API cost' },
        ],
        points: [
          'Audits local logs across Claude Code, Antigravity, Codex, Gemini CLI, OpenCode, and Cursor to pinpoint context bloat.',
          'Trims verbose tool outputs deterministically via PreToolUse hooks before they compound across conversation turns.',
          'Blocks expired-cache misfires and provides compact /handoff session reset workflows.',
          'Includes a zero-dependency Stdio MCP server (auto-registered in Claude Desktop, Antigravity, and Codex) for direct agent integration.',
        ],
        stack: ['TypeScript', 'Node.js CLI', 'PreToolUse Hooks', 'Stdio MCP', 'npm'],
        links: [
          { label: 'GitHub', href: 'https://github.com/yihongchen772-alt/tokenfat', primary: true },
          { label: 'npm Package', href: 'https://www.npmjs.com/package/tokenfat', primary: false },
        ],
      },
      zh: {
        eyebrow: '旗舰 CLI · npm v0.5.0 · MIT',
        title: 'tokenfat',
        summary:
          '面向 AI 编程代理的本地取证分析与主动防护套件——纯本地解析会话日志，零联网请求、零大模型调用费用。',
        metrics: [
          { v: '7', k: '支持客户端' },
          { v: '100%', k: '纯本地 · 零联网' },
          { v: '$0', k: '大模型调用费' },
        ],
        points: [
          '覆盖 Claude Code、Antigravity、Codex、Gemini CLI、OpenCode 与 Cursor 本地日志，确定性定位上下文膨胀来源。',
          '通过 PreToolUse Hook 自动裁剪冗长命令行与工具输出，避免多轮对话滚雪球式耗费 Token。',
          '拦截缓存失效后的误发送，并提供紧凑的 /handoff 会话交接工作流。',
          '内置零依赖 Stdio MCP 服务（自动注册至 Claude Desktop、Antigravity 与 Codex），可直接接入各类编程代理。',
        ],
        stack: ['TypeScript', 'Node.js CLI', 'PreToolUse Hooks', 'Stdio MCP', 'npm'],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/yihongchen772-alt/tokenfat', primary: true },
          { label: 'npm 页面', href: 'https://www.npmjs.com/package/tokenfat', primary: false },
        ],
      },
    },
    'careerplatform-local': {
      en: {
        eyebrow: 'Desktop App · v2.3.2 · macOS & Windows',
        title: 'careerplatform-local · 求职罗盘',
        summary:
          'Local-first desktop workspace built for campus recruiting pipelines. Free with no account required — all recruiting data stays exclusively on the user’s machine.',
        metrics: [
          { v: 'v2.3.2', k: 'Latest release' },
          { v: '0 Cloud', k: 'On-device storage' },
          { v: 'Mac / Win', k: 'Desktop targets' },
        ],
        points: [
          'IMAP email sync parses recruiting invitations directly into a structured interview calendar with reversible actions.',
          'Multi-page web application autofill via built-in browser and companion Chrome / Edge extension.',
          'Local Kanban board tracks application stages without cloud login or subscription lock-in.',
        ],
        stack: ['TypeScript', 'Electron', 'Next.js 16', 'Prisma', 'Chrome / Edge Ext'],
        links: [
          { label: 'GitHub', href: 'https://github.com/yihongchen772-alt/careerplatform-local', primary: true },
          { label: 'Website', href: 'https://yihongchen772-alt.github.io/careerplatform-local/', primary: false },
          { label: 'Releases', href: 'https://github.com/yihongchen772-alt/careerplatform-local/releases/latest', primary: false },
        ],
      },
      zh: {
        eyebrow: '本地桌面应用 · v2.3.2 · macOS & Windows',
        title: 'careerplatform-local · 求职罗盘',
        summary:
          '面向秋招流程打造的本地优先桌面工作台。免费且无需注册账号，所有投递记录与简历数据均仅存于本地电脑。',
        metrics: [
          { v: 'v2.3.2', k: '当前版本' },
          { v: '纯本地', k: '数据不出本机' },
          { v: 'Mac / Win', k: '双端安装包' },
        ],
        points: [
          '通过 IMAP 自动解析招聘邮件并排入面试日历，所有同步操作支持一键撤销。',
          '内置浏览器配合 Chrome / Edge 扩展，实现多页校招网申表单自动填写。',
          '本地看板清晰追踪各家公司投递与面试阶段，彻底摆脱云端账号绑定。',
        ],
        stack: ['TypeScript', 'Electron', 'Next.js 16', 'Prisma', 'Chrome / Edge 扩展'],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/yihongchen772-alt/careerplatform-local', primary: true },
          { label: '产品介绍页', href: 'https://yihongchen772-alt.github.io/careerplatform-local/', primary: false },
          { label: '下载版本', href: 'https://github.com/yihongchen772-alt/careerplatform-local/releases/latest', primary: false },
        ],
      },
    },
    'pendulum-ppo-sim2real': {
      en: {
        eyebrow: 'Hardware RL & Control · NUS M.Sc.',
        title: 'pendulum-ppo-sim2real',
        summary:
          'Continuous-action PPO controllers trained in a hardware-calibrated simulator and deployed directly at 250 Hz on a real Acrome cart–pole inverted pendulum.',
        metrics: [
          { v: '250 Hz', k: 'Real-time loop' },
          { v: '±2 mm', k: 'vs 72–86 mm LQR' },
          { v: '4.3–4.9', k: 'Peak |S| (LQR ≥6.4)' },
        ],
        points: [
          'Built from closed-loop system identification to calibrate simulation dynamics against real Acrome hardware.',
          'Compiled and deployed onto Raspberry Pi via Simulink + Embedded Coder at a deterministic 250 Hz control rate.',
          'Under ±20 mrad sensor offset testing, PPO S17 centres cart position within ±2 mm while supplied LQR drifts 72–86 mm.',
          'Recovers cleanly from physical push disturbances in 0.76–0.88 s while lowering peak sensitivity |S| to 4.3–4.9.',
        ],
        stack: ['MATLAB', 'Simulink', 'Embedded Coder', 'Python', 'Raspberry Pi', 'PPO'],
        links: [
          { label: 'GitHub', href: 'https://github.com/yihongchen772-alt/pendulum-ppo-sim2real', primary: true },
        ],
      },
      zh: {
        eyebrow: '实物强化学习控制 · NUS 硕士课题',
        title: 'pendulum-ppo-sim2real',
        summary:
          '基于闭环辨识与硬件校准仿真训练连续动作 PPO 策略，并以 250 Hz 直接部署至真实 Acrome 倒立摆硬件，全面对比原厂 LQR。',
        metrics: [
          { v: '250 Hz', k: '实机控制频率' },
          { v: '±2 mm', k: '偏置回中 (LQR 72–86)' },
          { v: '4.3–4.9', k: '峰值 |S| (LQR ≥6.4)' },
        ],
        points: [
          '通过闭环系统辨识校准动力学仿真环境，缩小仿真到实机的动力学差距。',
          '经由 Simulink + Embedded Coder 生成代码并部署至树莓派，稳定运行 250 Hz 实时闭环控制。',
          '在 ±20 mrad 传感器偏置实机测试中，PPO S17 将小车稳定回中至 ±2 mm 内，而原厂 LQR 漂移达 72–86 mm。',
          '实机外部推力扰动恢复时间为 0.76–0.88 s，峰值灵敏度 |S| 降至 4.3–4.9（原厂 LQR ≥6.4）。',
        ],
        stack: ['MATLAB', 'Simulink', 'Embedded Coder', 'Python', 'Raspberry Pi', 'PPO'],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/yihongchen772-alt/pendulum-ppo-sim2real', primary: true },
        ],
      },
    },
    'isaaclab-factory': {
      en: {
        eyebrow: 'Robotic Manipulation · Isaac Lab',
        title: 'IsaacLab-Factory',
        summary:
          'Standalone Isaac Lab environment (Isaac-Factory-PegInsert-Local-Direct-v0) for GPU-parallel Franka 8 mm peg-in-hole assembly with 6D end-effector pose delta control.',
        metrics: [
          { v: '8 mm', k: 'Peg-in-hole clearance' },
          { v: '6D Δpose', k: 'EE action space' },
          { v: '4+ Algos', k: 'PPO · SAC · TD3 · RRT' },
        ],
        points: [
          'Encapsulates a standalone GPU-parallel PhysX assembly task for tight-tolerance Franka peg-in-hole insertion.',
          'Benchmarks on-policy PPO across four policy backbones: MLP, GRU, LSTM, and Transformer (RL-Games).',
          'Compares against off-policy SAC (RL-Games), TD3 (skrl), and classical scripted + RRT baselines under identical conditions.',
        ],
        stack: ['Python', 'Isaac Lab', 'PhysX', 'RL-Games', 'skrl', 'Franka'],
        links: [
          { label: 'GitHub · Er1k99', href: 'https://github.com/Er1k99/IsaacLab-Factory', primary: true },
        ],
      },
      zh: {
        eyebrow: '机械臂操作基准 · Isaac Lab',
        title: 'IsaacLab-Factory',
        summary:
          '独立封装的 Isaac Lab 机械臂装配环境（Isaac-Factory-PegInsert-Local-Direct-v0），面向 GPU 并行 Franka 8 mm 轴孔装配与 6D 末端位姿增量控制。',
        metrics: [
          { v: '8 mm', k: '轴孔装配尺寸' },
          { v: '6D Δpose', k: '末端位姿增量动作' },
          { v: '多算法对照', k: 'PPO · SAC · TD3 · RRT' },
        ],
        points: [
          '基于 PhysX 构建独立可复现的 GPU 并行 Franka 8 mm 紧密插孔仿真环境。',
          '系统对比 RL-Games 框架下 MLP、GRU、LSTM、Transformer 四类 PPO 策略骨干网络。',
          '在统一评测基准下横向比较离线策略 SAC（RL-Games）、TD3（skrl）以及脚本/RRT 经典规划基线。',
        ],
        stack: ['Python', 'Isaac Lab', 'PhysX', 'RL-Games', 'skrl', 'Franka'],
        links: [
          { label: 'GitHub · Er1k99', href: 'https://github.com/Er1k99/IsaacLab-Factory', primary: true },
        ],
      },
    },
    'me5106-p3-band-split': {
      en: {
        eyebrow: 'Acoustic Signal Processing · NUS ME5106',
        title: 'me5106-p3-band-split',
        summary:
          'Controlled acoustic band-splitting study for LPBF laser power and scan speed prediction across 0–120 kHz acoustic spectra.',
        metrics: [
          { v: '55.5 kHz', k: 'Spectral trough' },
          { v: '15.97%', k: 'Fixed vs 15.88% EWT' },
          { v: '−5.5 pp', k: 'vs 40 kHz (p=0.002)' },
        ],
        points: [
          'Demonstrates that adaptive Empirical Wavelet Transform (EWT) converges to the same 55.5 kHz spectral trough in 379 out of 380 splits.',
          'Isolates the physical cause to an intrinsic measurement-chain spectral trough rather than per-sample adaptive advantage.',
          'A fixed 55.5 kHz band split achieves 15.97% MAPE — statistically matching adaptive EWT (15.88% MAPE) while cutting error by 5.5 pp over the 40 kHz baseline (p=0.002).',
        ],
        stack: ['Python', 'SciPy', 'Empirical Wavelet Transform', 'LPBF Acoustics'],
        links: [
          { label: 'GitHub', href: 'https://github.com/yihongchen772-alt/me5106-p3-band-split', primary: true },
        ],
      },
      zh: {
        eyebrow: '工业声学信号处理 · NUS ME5106',
        title: 'me5106-p3-band-split',
        summary:
          '面向 LPBF 激光功率与扫描速度预测的 0–120 kHz 声学分带对照研究，定量拆解自适应经验小波变换（EWT）的真实增益来源。',
        metrics: [
          { v: '55.5 kHz', k: '测量链固有谱谷' },
          { v: '15.97%', k: '固定分带 vs 15.88% EWT' },
          { v: '−5.5 pp', k: '较 40 kHz 基线 (p=0.002)' },
        ],
        points: [
          '实验发现自适应 EWT 在 380 次划分中有 379 次稳定收敛至 55.5 kHz 同一频率边界。',
          '证明该增益来自识别测量链固有的 55.5 kHz 频谱凹谷，而非逐样本自适应边界本身。',
          '直接采用固定 55.5 kHz 分带即可达到 15.97% MAPE，与自适应 EWT（15.88% MAPE）统计等效，并较 40 kHz 基线显著降低 5.5 个百分点（p=0.002）。',
        ],
        stack: ['Python', 'SciPy', '经验小波变换 (EWT)', 'LPBF 声学监测'],
        links: [
          { label: 'GitHub 仓库', href: 'https://github.com/yihongchen772-alt/me5106-p3-band-split', primary: true },
        ],
      },
    },
  };

  let currentLang = 'en';
  let activeSheetId = null;
  let lastTriggerEl = null;
  let toastTimer = null;

  /* Sticky Nav Border Enhancement */
  const nav = document.getElementById('site-nav');
  if (nav) {
    const syncNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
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

  /* Language Management — iOS Segmented Control + ?lang= Query Param */
  const langControl = document.getElementById('lang-control');
  const langBtns = document.querySelectorAll('[data-lang-btn]');

  function applyLanguage(lang, persist, syncUrl) {
    const safeLang = lang === 'zh' ? 'zh' : 'en';
    currentLang = safeLang;
    document.documentElement.lang = safeLang === 'zh' ? 'zh-CN' : 'en';

    const dict = TRANSLATIONS[safeLang];
    if (dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    if (langControl) {
      langControl.setAttribute('data-active', safeLang);
    }
    langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === safeLang));
    });

    if (activeSheetId) {
      renderSheet(activeSheetId);
    }

    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, safeLang);
      } catch (e) {}
    }

    if (syncUrl && window.history && typeof window.history.replaceState === 'function') {
      try {
        const url = new URL(window.location.href);
        if (safeLang === 'zh') {
          url.searchParams.set('lang', 'zh');
        } else if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', 'en');
        }
        window.history.replaceState({}, '', url.toString());
      } catch (e) {}
    }
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'zh' || q === 'zh-cn') return 'zh';
      if (q === 'en') return 'en';
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  applyLanguage(detectInitialLang(), false, false);

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang-btn');
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang, true, true);
      }
    });
  });

  /* iOS Sheet Modal / Drawer */
  const sheetBackdrop = document.getElementById('project-sheet');
  const sheetClose = document.getElementById('sheet-close');
  const sheetEyebrow = document.getElementById('sheet-eyebrow');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetSummary = document.getElementById('sheet-summary');
  const sheetMetrics = document.getElementById('sheet-metrics');
  const sheetPoints = document.getElementById('sheet-points');
  const sheetStack = document.getElementById('sheet-stack');
  const sheetActions = document.getElementById('sheet-actions');

  function renderSheet(projectId) {
    const project = SHEET_DATA[projectId];
    if (!project) return;
    const data = project[currentLang] || project.en;

    sheetEyebrow.textContent = data.eyebrow;
    sheetTitle.textContent = data.title;
    sheetSummary.textContent = data.summary;

    sheetMetrics.innerHTML = '';
    data.metrics.forEach((m) => {
      const cell = document.createElement('div');
      const val = document.createElement('div');
      val.className = 'sheet-metric-v';
      val.textContent = m.v;
      const key = document.createElement('div');
      key.className = 'sheet-metric-k';
      key.textContent = m.k;
      cell.appendChild(val);
      cell.appendChild(key);
      sheetMetrics.appendChild(cell);
    });

    sheetPoints.innerHTML = '';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      sheetPoints.appendChild(li);
    });

    sheetStack.innerHTML = '';
    data.stack.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'sheet-tag';
      span.textContent = tag;
      sheetStack.appendChild(span);
    });

    sheetActions.innerHTML = '';
    data.links.forEach((lk) => {
      const a = document.createElement('a');
      a.className = lk.primary ? 'btn btn-primary' : 'btn btn-glass';
      a.href = lk.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = lk.label + ' ↗';
      sheetActions.appendChild(a);
    });
  }

  function openSheet(projectId, triggerEl) {
    if (!sheetBackdrop || !SHEET_DATA[projectId]) return;
    activeSheetId = projectId;
    lastTriggerEl = triggerEl || null;
    renderSheet(projectId);
    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sheet-open');
    if (sheetClose) sheetClose.focus();
  }

  function closeSheet() {
    if (!sheetBackdrop || !activeSheetId) return;
    activeSheetId = null;
    sheetBackdrop.classList.remove('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('sheet-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  document.querySelectorAll('[data-sheet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSheet(btn.getAttribute('data-sheet'), btn);
    });
  });

  if (sheetClose) {
    sheetClose.addEventListener('click', closeSheet);
  }

  if (sheetBackdrop) {
    sheetBackdrop.addEventListener('click', (e) => {
      if (e.target === sheetBackdrop) closeSheet();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeSheetId) {
      closeSheet();
    }
  });

  /* Copy-to-Clipboard & iOS Pill Toast */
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
      { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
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
