/*
 * =====================================================================
 * 张景润（良夜）个人网站配置文件（data.js）
 * 已完成脱敏：不含手机号、不含具体公司名称、不含私密记录
 * =====================================================================
 */

window.SITE = {
  name: '张景润',
  alias: '良夜',
  enName: 'KENT',
  role: '游戏客户端开发',
  tagline: '上海 · 游戏客户端开发',
  heroHeadline: '你好，我是张景润。',
  heroGreeting: '网名良夜，在上海写游戏客户端。',
  heroIntro:
    '2024 年毕业于江南大学数字媒体技术专业，主要用 Unity、团结引擎和 Godot 4 做客户端开发，也做过一些 XR 场馆和 AI 语音相关的项目。平时喜欢看书、拍照，偶尔写点东西。这里放我的简历和做过的项目。',
  location: '上海',
  status: '在职，看机会',
  updated: '2026 年 12 月',
  github: 'goodnighttt335',

  heroPhoto: {
    src: 'assets/tokyo-tower.jpg',
    alt: '东京塔夜景',
    caption: '东京 · 2026.10',
    credit: '自己拍的',
  },

  links: {
    email: 'jingrun335@gmail.com',
    github: 'https://github.com/goodnighttt335',
    feishu: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c',
    pico: 'https://store.picoxr.com/cn/detail/1/7450340155757903907',
    bilibili: 'https://www.bilibili.com/video/BV1MQj4znECy/',
  },

  quickNav: [
    {
      num: '01',
      route: '#/resume',
      title: '简历',
      desc: '工作经历、核心项目、技术栈和教育背景，支持直接打印或导出 PDF。',
    },
    {
      num: '02',
      route: '#/works',
      title: '作品集',
      desc: '整理了近两年做过的 8 个项目，包括商业客户端、独立游戏和 XR / 3D。',
    },
    {
      num: '03',
      route: '#/about',
      title: '关于我',
      desc: '工作之外的一些事、以前写过的小说、平时看什么，以及联系方式。',
    },
  ],

  // ── 简历数据（#/resume，已脱敏） ──
  resume: {
    headline: '2 年+ Unity / 团结引擎 / Godot 4 客户端开发经验，做过移动端性能优化、双热更新与多端发版',
    summary:
      '先后在游戏与 AI 互动团队、XR 空间交互团队负责多款商业客户端开发，参与过《外婆的手账本》《一起去取经》、AIFriends 等项目；也作为主程做过双人解谜独立游戏《2P连接中》（Steam 预约、B 站 20w+ 播放）并独立完成《龙眼直播》Pico 商店上架。目前主要关注客户端架构、性能优化和 AI 辅助研发流程。',

    experience: [
      {
        period: '2025.08 — 至今',
        org: '游戏与 AI 互动娱乐团队',
        title: '游戏客户端开发工程师',
        location: '上海',
        highlights: [
          '参与 3 款不同引擎商业产品的客户端开发：Godot 4 3D 叙事解谜《外婆的手账本》（TapTap 上线试玩）、团结引擎微信小游戏《一起去取经》、Unity 3D AI 角色陪伴应用 AIFriends。',
          '负责移动端性能优化与 GPU 画质分级、Stage 粒度存档、Addressables + HybridCLR 双热更新、组队及 UGC 模块，覆盖方案设计、开发联调到打包发版。',
          '整理团队的打包构建、热更新操作与移动端性能排查文档，供跨项目交接和新人上手使用。',
        ],
      },
      {
        period: '2024.07 — 2025.08',
        org: 'XR 空间交互与文旅科技团队',
        title: 'Unity 客户端开发',
        location: '厦门 / 上海',
        highlights: [
          '基于 Photon 状态同步与 RPC 实现大空间多人在线及多端远程场控；基于 XLua + AssetBundle 搭建热更新框架，并开发分点位打包与贴图自动压缩工具。',
          '结合 Timeline、Cinemachine 和 DOTween 制作可视化剧情动线编辑器，方便策划直接配置触发节点与手势、语音、图像识别交互。',
          '用 UGUI + MVC 搭建登录与大厅模块，接入 AVProVideo 全景拉流、Agora RTM 及 Pico 支付/内容安全服务；独立完成《龙眼直播》Pico 商店上架，并完成《文明一万年》与《欧洲骑士展》多地线下场馆交付。',
        ],
      },
    ],

    keyProjects: [
      {
        name: '《外婆的手账本》· Godot 4 3D 叙事解谜',
        role: '核心客户端 · TapTap 上线试玩',
        period: '2026.06 — 至今',
        points: [
          '围绕 16.7ms 帧预算排查中低端安卓的卡顿与发热问题（Stage 切换实例化峰值 145ms）：落地 Level 预加载与内存预算回收、搅拌 PaintMap 改由 GPU 计算、移除全屏 3D SubViewport 并将实时阴影由 8192 收敛为预算制。',
          '建立「GPU 型号 → 画质档位」配置表，启动时自动匹配极速/流畅/高清三档并支持手动覆盖持久化；独立实现 Stage 粒度自动存档（含 schema_version 迁移及云存档解耦层）。',
          '编写 Godot Shader 实现油面波纹与刷子跟随效果，接入 Wwise 音频与 TapTap 防沉迷 SDK。',
        ],
      },
      {
        name: '《一起去取经》· 团结引擎 微信小游戏 2.5D 多人放置 RPG',
        role: '客户端开发 · 微信小游戏 / Android',
        period: '2026.03 — 2026.08',
        points: [
          '基于 Zenject + UniTask + R3 架构与 42 张 FlatBuffers 配表，设计 5 层 Addressables 分包（启动包 <2MB、首包预载、高频配置包、5~50MB 章节增量包、活动/渠道包），按三类 Label 隔离依赖并结合 HybridCLR 跑通资源与代码双热更新。',
          '重构 InteractStage 以支持链式选择、分支与回退；基于事件流和 R3 同步队伍状态，修复组队角色位置异常。',
          '扩展 GameBuilder 配合 Jenkins 多平台构建，接入 QuickSDK 完成实名认证、防沉迷与版号送审链路。',
        ],
      },
      {
        name: 'AIFriends · Unity 3D AI 角色陪伴应用',
        role: '客户端开发 · LLM + 实时语音',
        period: '2025.08 — 2026.02',
        points: [
          '打通 ASR → LLM 流式输出 → 分句 TTS 边合成边播放 → Audio2Face 口型表情驱动链路，基于 CancellationToken + UniTask 支持随时语音打断（Barge-in）。',
          '完成 UGC 智能体创建与角色广场功能，Avatar 按 zip 内容标识版本化增量下载并配合 LRU 缓存淘汰；将聊天记录从单字段 JSON 迁移至 LiteDB 表结构，解决多账号串号与查询卡顿。',
          '以相机直出模型 + 天空盒替代 RawImage + RenderTexture，省去常驻 RT 并修复头发飘带抖动；用 Odin 开发 Excel→Sproto 配表工具，封装支付 aar，接入 Loki + Grafana 埋点与 TestFlight 发版。',
        ],
      },
      {
        name: '《2P连接中》· Unity 双人合作解谜独立游戏',
        role: '主程 · Steam 预约 / B 站 20w+ 播放',
        period: '2025.09 — 2025.12',
        points: [
          '从 0 搭建 Zenject + UniTask + R3 异步响应式框架、Excel→bytes 配表管线与 FMOD 音频系统，实现可恢复玩家/敌人/物理状态的存档点、NavMeshAgent 敌人 AI 与 NodeCanvas 对话系统。',
          '用 n8n 串联 SVN Webhook → svn diff → LLM 解读改动 → 飞书机器人推送，让策划和美术不用看代码就能知道每次提交改了什么；21 天交付 Demo，Steam 开放预约，B 站视频累计播放 20w+、涨粉 4000+。',
        ],
      },
    ],

    education: [
      {
        period: '2020.09 — 2024.06',
        school: '江南大学',
        degree: '工学学士 · 数字媒体技术',
        location: '江苏无锡',
        grade: 'CET-6 612 · 二等奖学金 · 优秀奋进奖学金',
        detail: '主修计算机图形学、数据结构与算法、C# 程序设计、游戏引擎原理、虚拟现实技术，可流畅阅读英文技术文档。',
      },
    ],

    skills: [
      {
        group: '引擎与语言',
        items: ['C#', 'Unity / 团结引擎 (UGUI/URP/Timeline)', 'Godot 4 (GDScript)', 'Lua / C++ (了解)', 'Three.js / WebGL'],
      },
      {
        group: '客户端架构',
        items: ['MVC / MVP / MVVM', '状态机 / 事件驱动', 'Zenject 依赖注入', 'UniTask 异步', 'UniRx / R3 响应式'],
      },
      {
        group: '资源与热更新',
        items: ['Addressables / AssetBundle 分包', 'Label 依赖隔离', 'HybridCLR (IL2CPP)', 'XLua 热更新', 'LRU 缓存策略'],
      },
      {
        group: '性能优化与图形',
        items: ['Unity / Godot Profiler', '16.7ms 帧预算排查', '预加载 / 分帧实例化 / 对象池', 'GPU 机型画质分级', 'ShaderGraph / Godot Shader'],
      },
      {
        group: '网络、数据与发布',
        items: ['HTTP / WebSocket', 'Protobuf / Sproto / FlatBuffers', 'Photon 状态同步 & RPC', 'LiteDB', 'Editor / Odin / Jenkins', '微信小游戏 / TapTap / FMOD / Wwise'],
      },
      {
        group: 'AI 辅助研发',
        items: ['LLM 流式对话 / ASR / TTS', 'Audio2Face 口型驱动', 'Claude Code / Codex / Cursor', 'n8n 自动化工作流'],
      },
    ],
  },

  // ── 作品集 & 首页书票数据 ──
  // 如需替换封面图，把图片放到 assets/ 目录并填进 image 字段即可。
  works: [
    {
      id: 'grandma-journal',
      title: '《外婆的手账本》',
      subtitle: 'Godot 4 · 3D 叙事解谜',
      year: '2026',
      dateLabel: '2026.06 — 今',
      category: '商业客户端',
      motif: 'journal',
      tone: 'terracotta',
      image: '',
      role: '核心客户端开发',
      tagline: 'Godot 4 3D 叙事解谜，已在 TapTap 上线试玩，负责移动端性能优化、画质分级和存档系统。',
      description:
        '围绕手账本记忆展开的 3D 交互解谜游戏。主要负责中低端安卓的卡顿与发热排查、GPU 画质分级表、可迁移版本存档系统，以及油面波纹等 Shader 效果。',
      highlights: [
        '解决 145ms Stage 切换实例化峰值，PaintMap 改为 GPU 计算并收束阴影预算',
        '启动自动识别 GPU 型号匹配三档画质，支持手动覆盖持久化',
        '解耦 Stage 粒度自动存档与数据层，预留 TapTap / Steam 云存档接口',
      ],
      tags: ['Godot 4', '性能优化', 'Shader', 'Wwise', 'TapTap'],
      links: [],
    },
    {
      id: 'microworld',
      title: 'MicroWorld',
      subtitle: 'Three.js / WebGL & Blender',
      year: '2026',
      dateLabel: '2026.08 — 今',
      category: 'XR 与 3D',
      motif: 'cube',
      tone: 'slate',
      image: '',
      role: '个人项目',
      tagline: '业余用 Three.js 和 Blender 做的 10+ 个实时 3D 工业产线与微观场景实验。',
      description:
        '包含汽车总装车间、新能源电芯研发线、灌装车间和自动化电池工厂等实时交互场景，顺手发过几条演示视频，收到了几个真实的工业客户询单。',
      highlights: [
        '10+ 个实时 WebGL / Three.js 场景和 Blender 微观模型实验',
        '《大水工厂》数字孪生演示发到抖音后一夜涨粉约 1000',
      ],
      tags: ['Three.js', 'WebGL', 'Blender', '数字孪生'],
      links: [
        { label: 'GitHub', url: 'https://github.com/goodnighttt335' },
      ],
    },
    {
      id: 'journey-west',
      title: '《一起去取经》',
      subtitle: '团结引擎 · 微信小游戏 RPG',
      year: '2026',
      dateLabel: '2026.03 — 08',
      category: '商业客户端',
      motif: 'cloud',
      tone: 'ochre',
      image: '',
      role: '客户端开发',
      tagline: '微信小游戏 2.5D 放置 RPG，启动包压在 2MB 以内，跑通 Addressables + HybridCLR 双热更新。',
      description:
        '服务端算战斗、客户端做演出回放的多人放置 RPG。负责 5 层资源分包、剧情交互流程重构、R3 响应式组队同步和多渠道打包接入。',
      highlights: [
        '5 层 Addressables 分包 + 三类 Label 依赖隔离，启动包 <2MB',
        'HybridCLR + Addressables 跑通多渠道代码和资源双热更新',
        '重构 InteractStage 支持链式选择、分支与回退',
      ],
      tags: ['团结引擎', '微信小游戏', 'Addressables', 'HybridCLR'],
      links: [],
    },
    {
      id: '2p-connecting',
      title: '《2P连接中》',
      subtitle: 'Unity · 双人合作解谜',
      year: '2025',
      dateLabel: '2025.09 — 12',
      category: '独立游戏',
      motif: 'link',
      tone: 'terracotta',
      image: '',
      role: '主程',
      tagline: '21 天 GameJam 立项的双人解谜独立游戏，Steam 开放预约，B 站视频累计播放 20w+。',
      description:
        '从 0 搭了 Zenject + UniTask + R3 框架、FMOD 音频、物理存档点和敌人 AI；还用 n8n 接了 SVN 提交通知，让策划和美术不用看代码就能跟进改动。',
      highlights: [
        '21 天内完成 GameJam Demo，后续迭代至抖音青芽与 Steam 预约版',
        'n8n + SVN Webhook + LLM 自动在飞书群里播报代码改动影响',
        'B 站宣发视频累计播放 20w+、账号涨粉 4000+',
      ],
      tags: ['Unity', 'Zenject', 'FMOD', 'n8n', 'Steam'],
      links: [],
    },
    {
      id: 'aifriends',
      title: 'AIFriends',
      subtitle: 'Unity · 3D AI 语音陪伴',
      year: '2025—2026',
      dateLabel: '2025.08 — 26.02',
      category: 'AI 与交互',
      motif: 'voice',
      tone: 'sage',
      image: '',
      role: '客户端开发',
      tagline: '3D AI 角色陪伴应用，打通流式语音对话、随时打断、Audio2Face 口型驱动和 UGC 广场。',
      description:
        '负责实时语音交互链路、Avatar 增量缓存下载、聊天记录迁移 LiteDB 以及相机直出渲染优化，覆盖 Android 和 iOS TestFlight 发版。',
      highlights: [
        'CancellationToken + UniTask 支持对话中随时语音打断（Barge-in）',
        '聊天记录迁移到 LiteDB 表结构，解决旧版串号和查询慢的问题',
        '改用相机直出替代常驻 RenderTexture，顺带修掉了头发飘带抖动',
      ],
      tags: ['Unity', 'LLM Streaming', 'Audio2Face', 'LiteDB'],
      links: [],
    },
    {
      id: 'color-resonance',
      title: '《色界共鸣》',
      subtitle: 'Unity · GameJam 3D 解谜',
      year: '2025',
      dateLabel: '2025',
      category: '独立游戏',
      motif: 'prism',
      tone: 'ochre',
      image: '',
      role: '客户端开发',
      tagline: '开拓芯 GameJam 作品，利用双相机 CullingMask 做红蓝色彩分裂视野的双人解谜。',
      description:
        '两个角色看到的场景物件按颜色区分，需要互相配合解谜；实现了 Photon 多人同步、三层 HFSM 敌人 AI、JSON 存档和批量加碰撞体的编辑器工具。',
      highlights: [
        'CullingMask + ColorTag 实现红蓝双视角差异化可见机制',
        '三层 HFSM 敌人 AI + NavMeshAgent 寻路 + Cinemachine 镜头',
      ],
      tags: ['Unity', 'GameJam', 'CullingMask', 'Photon'],
      links: [
        { label: 'B 站演示', url: 'https://www.bilibili.com/video/BV1MQj4znECy/' },
      ],
    },
    {
      id: 'longyan-vr',
      title: '《龙眼直播》',
      subtitle: 'Pico 4 · VR 全景直播',
      year: '2024—2025',
      dateLabel: '2024.07 — 25.08',
      category: 'XR 与 3D',
      motif: 'vr',
      tone: 'slate',
      image: '',
      role: 'Unity 客户端开发',
      tagline: 'Pico 4 VR 全景直播客户端，已正式上架 Pico 商店，负责大厅、拉流、语音与提审上架。',
      description:
        '用 UGUI + MVC 搭了登录、直播大厅和个人资料面板，接入 AVProVideo 全景视频拉流、Agora 实时语音和 Pico 支付，用图集和对象池做了 VR 端优化。',
      highlights: [
        '独立走完 Pico 应用商店审核并正式上架',
        '通过 SpriteAtlas 图集、对象池与自定义 Shader 降低 DrawCall',
      ],
      tags: ['Unity', 'Pico VR', 'AVProVideo', 'MVC'],
      links: [
        { label: 'Pico 商店', url: 'https://store.picoxr.com/cn/detail/1/7450340155757903907' },
      ],
    },
    {
      id: 'lbe-ar-exhibits',
      title: '《文明一万年》&《欧洲骑士展》',
      subtitle: 'Unity · VR 大空间 & Rokid AR',
      year: '2024—2025',
      dateLabel: '2024 — 2025',
      category: 'XR 与 3D',
      motif: 'arch',
      tone: 'sage',
      image: '',
      role: 'Unity 客户端与现场交付',
      tagline: '落地武汉、三明、深圳南山和甘肃的线下 VR 大空间与 AR 展项，含多人同步与动线工具。',
      description:
        '用 Photon 做大空间多人同步和远程场控，XLua + AB 包做热更新；顺手写了可视化动线配置和贴图数组打包工具，跟着跑了多城线下场馆交付。',
      highlights: [
        'VR 大空间《文明一万年》落地武汉、三明；AR《欧洲骑士展》落地深圳南山、甘肃',
        '自研可视化剧情动线编辑器与贴图数组序列化工具',
      ],
      tags: ['Pico LBE', 'Rokid AR', 'Photon', 'XLua'],
      links: [
        { label: '飞书作品集', url: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c' },
      ],
    },
  ],

  // ── 关于页数据（#/about） ──
  about: {
    paragraphs: [
      '我是张景润，网名良夜，英文名 Kent。2024 年本科毕业于江南大学数字媒体技术专业，现在在上海做游戏客户端开发。',
      '这两年先后用过 Unity、团结引擎和 Godot 4，做过线下 VR 大空间、AR 展项、AI 语音应用，也做过商业游戏和 GameJam 独立游戏。写代码时既喜欢查 Profiler、抠性能，也关心做出来的东西好不好用、玩家实际体验怎么样。',
      '平时工作之外主要是看书、拍照和玩游戏，偶尔也写点东西。读历史、小说和人文社科多一些，偶尔也会把日常做 3D 或写代码的过程整理成图文和视频发在网上。',
    ],
    principles: [
      { title: '先把东西做出来', text: '比起一直停留在构想里，更习惯先做一个能跑起来的版本，再根据真实反馈慢慢改。' },
      { title: '把复杂留给自己', text: '写工具、调性能或者做交互时，尽量让用它的人省心，不为了炫技把简单问题写复杂。' },
      { title: '保持好奇心', text: '游戏、AI、3D、摄影和书都是观察世界的方式，跨领域的东西常常能互相启发。' },
    ],
    writings: [
      {
        meta: '《科幻世界》2020 年第 1 期',
        title: '《天空之城》',
        note: '高中时以本名发表的一篇短篇科幻小说，写机器人士兵为去往“浮岛”而战的故事。当时编辑的评语是“结构精巧，语言简练”。',
      },
      {
        meta: '阅读记录',
        title: '历史、小说与社科',
        note: '在微信读书断断续续读过 1200 多个小时，也留过不少批注。平时什么杂书都看，对历史、人物传记和小说偏爱多一点。',
      },
      {
        meta: '一些分享',
        title: '技术笔记与 3D 演示',
        note: '偶尔会在 B 站、小红书和抖音发一些 Unity 经验、3D 工业场景演示或独立游戏开发过程。',
      },
    ],
  },
};

/*
 * =====================================================================
 * 首页交互式 SVG 时间轴数据（LIFE，真实脱敏经历）
 * =====================================================================
 */
window.LIFE = {
  start: '2020-01-01',

  limbs: [
    {
      key: 'college',
      name: '江南大学 · 数字媒体技术',
      start: '2020-09-01',
      end: '2024-06-30',
      span: '2020 — 2024',
      tone: 'sage',
      more: '#/resume',
      blurb: '本科四年，主修图形学、数据结构、C# 和游戏引擎原理，拿过二等奖学金，CET-6 612。',
      leaves: [
        { title: '图形学与引擎入门', year: '2021 — 2023', text: '学 C#、数据结构和计算机图形学，开始自己动手做交互和游戏小原型。' },
        { title: '数据产品实习', year: '2023', text: '接触 SQL、Python 和数据分析工具，第一次在真实业务里看数据如何辅助决策。' },
      ],
    },
    {
      key: 'xr',
      name: 'XR 空间交互与文旅项目',
      start: '2024-07-01',
      end: '2025-08-01',
      span: '2024.07 — 2025.08',
      tone: 'ochre',
      more: '#/works',
      blurb: '做 Unity VR / AR 客户端开发、Photon 多人同步、XLua 热更新，也跟着跑了几座城市的线下交付。',
      leaves: [
        { title: '《龙眼直播》上架 Pico 商店', year: '2024 — 2025', text: '独立完成 VR 全景直播客户端开发、支付接入和商店审核上架。' },
        { title: '多地 VR / AR 展馆落地', year: '2025', text: '《文明一万年》和《欧洲骑士展》先后在武汉、三明、深圳南山和甘肃落地。' },
      ],
    },
    {
      key: 'game-ai',
      name: '游戏客户端与 AI 互动项目',
      start: '2025-08-01',
      end: 'now',
      span: '2025.08 — 今',
      tone: 'terracotta',
      more: '#/resume',
      blurb: '先后用 Unity、团结引擎和 Godot 4 做商业客户端，主要啃性能优化、双热更新和 AI 语音交互。',
      leaves: [
        { title: 'AIFriends 3D 语音陪伴', year: '2025.08 — 2026.02', text: '做实时语音对话、打断、口型驱动和 UGC 角色广场，并把聊天记录迁到了 LiteDB。' },
        { title: '《一起去取经》微信小游戏', year: '2026.03 — 2026.08', text: '把启动包压到 2MB 以内，跑通 5 层 Addressables 分包和 HybridCLR 双热更新。' },
        { title: '《外婆的手账本》上线试玩', year: '2026.06 — 今', text: '负责 Godot 4 移动端性能排查、GPU 画质分级和 Stage 粒度存档，已在 TapTap 试玩。' },
      ],
    },
  ],

  vines: [
    { label: '写游戏', title: '游戏与独立开发', text: '平时上班写商业客户端，业余也参加 GameJam 做点自己想玩的小游戏。', more: '#/works' },
    { label: '折腾 3D', title: 'XR、WebGL 与 Blender', text: '除了游戏引擎，也喜欢用 Three.js 和 Blender 做些微缩和工业场景。', more: '#/works' },
    { label: '看书拍照', title: '阅读、写作与摄影', text: '长期看书、偶尔拍照和写东西，算是写代码之外的另一种记录方式。', more: '#/about' },
  ],

  marks: [
    { vine: '看书拍照', date: '2020-01-15', title: '《天空之城》发表在《科幻世界》', text: '高中写的一篇短篇科幻，刊发在《科幻世界》2020 年第 1 期。' },
    { vine: '写游戏', date: '2025-11-15', title: '《2P连接中》Steam 预约 & B 站 20w+ 播放', text: '21 天 GameJam 做出来的双人解谜，后来继续打磨并开了 Steam 商店页。' },
    { vine: '折腾 3D', date: '2026-09-10', title: '开始做 MicroWorld 3D 场景', text: '业余做了 10+ 个 Three.js / Blender 实时交互场景，还意外接到了几个询单。' },
  ],
};
