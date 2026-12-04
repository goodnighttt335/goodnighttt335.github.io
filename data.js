/*
 * =====================================================================
 * 张景润（良夜）个人网站配置文件（data.js）
 * 已完成脱敏：不含手机号、不含具体公司全称/简称、不含私密生活记录
 * 修改本文件并推送到 GitHub 即可自动更新全站内容。
 * =====================================================================
 */

window.SITE = {
  name: '张景润',
  alias: '良夜',
  enName: 'LIANGYE · KENT',
  role: '游戏客户端开发工程师',
  tagline: 'SHANGHAI · 游戏客户端与数字造物',
  heroGreeting: '你好，我是张景润（良夜）。',
  heroHeadline: '读世界，造世界。',
  heroIntro:
    '本科毕业于江南大学数字媒体技术专业，拥有 2 年以上 Unity、团结引擎与 Godot 4 三引擎商业项目上线经验。我喜欢站在人文与科技的交汇处——既能钻进 Profiler 与 16.7ms 帧预算里攻坚，也始终在意叙事、审美与作品带给人的真实温度。',
  location: '上海',
  status: '在职 · 开放交流与机会',
  updated: '2026 年 12 月',
  github: 'goodnighttt335',

  // 首屏右侧暖纸摄影画框
  heroPhoto: {
    src: 'assets/tokyo-tower.jpg',
    alt: '夜色中的东京塔摄影',
    caption: 'TOKYO TOWER · 2026.10',
    credit: '良夜摄',
  },

  links: {
    email: 'jingrun335@gmail.com',
    github: 'https://github.com/goodnighttt335',
    feishu: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c',
    pico: 'https://store.picoxr.com/cn/detail/1/7450340155757903907',
    bilibili: 'https://www.bilibili.com/video/BV1MQj4znECy/',
  },

  // 首页底部快捷入口
  quickNav: [
    {
      num: '01',
      route: '#/resume',
      title: '完整个人简历',
      desc: '三引擎工程经历、性能与双热更新攻坚、专业技能与教育背景（支持一键打印 PDF）',
    },
    {
      num: '02',
      route: '#/works',
      title: '全部 8 项作品集',
      desc: '涵盖商业客户端、AI 实时语音陪伴、独立 GameJam 与线下 XR / 3D 实时场景',
    },
    {
      num: '03',
      route: '#/about',
      title: '关于我与志趣',
      desc: '人文与科技的交汇、《科幻世界》发表记录、长期阅读写作与联络方式',
    },
  ],

  // ── 完整简历数据（#/resume，已脱敏去公司名） ──
  resume: {
    headline: '2 年+ Unity / 团结引擎 / Godot 4 三引擎上线经验，擅长移动端性能攻坚与双热更新基建',
    summary:
      '先后在游戏与 AI 互动团队、XR 空间交互团队核心负责《外婆的手账本》《一起去取经》与 AIFriends 等多款商业客户端研发，独立主导双人合作解谜独立游戏《2P连接中》（Steam 预约、B 站 20w+ 播放）及《龙眼直播》（Pico 商店上架）。期待深入中大型游戏团队的客户端架构、性能基建与 AI 赋能研发方向，持续交付高完成度的多端商业产品。',

    experience: [
      {
        period: '2025.08 — 至今',
        org: '游戏与 AI 互动娱乐团队',
        title: '游戏客户端开发工程师',
        location: '上海',
        highlights: [
          '作为核心客户端参与 3 款不同引擎商业产品研发：Godot 4 3D 叙事游戏《外婆的手账本》（TapTap 上线试玩）、团结引擎微信小游戏《一起去取经》、Unity 3D AI 角色陪伴应用 AIFriends。',
          '独立负责移动端性能优化与 GPU 画质分级、Stage 粒度存档、Addressables + HybridCLR 双热更新、组队与 UGC 模块，覆盖 UML 方案评审、开发联调到打包上线全流程。',
          '输出打包构建、热更新操作、移动端性能排查等团队技术规范文档，作为跨项目交接与新人上手的标准资料。',
        ],
      },
      {
        period: '2024.07 — 2025.08',
        org: 'XR 空间交互与文旅科技团队',
        title: 'Unity 客户端开发',
        location: '厦门 / 上海',
        highlights: [
          '基于 Photon 状态同步 + RPC 实现大空间多人在线与多端远程场控；基于 XLua + AssetBundle 搭建热更新框架与分点位打包、贴图自动压缩工具。',
          '结合 Timeline + Cinemachine + DOTween 开发可视化剧情动线编辑器，支持策划零代码配置触发节点与手势/语音/图像识别交互。',
          '以 UGUI + MVC 搭建登录与大厅模块并接入 AVProVideo 全景拉流、Agora RTM 与 Pico 支付/内容安全服务，独立完成《龙眼直播》Pico 商店上架，落地《文明一万年》与《欧洲骑士展》多地场馆交付。',
        ],
      },
    ],

    keyProjects: [
      {
        name: '《外婆的手账本》· Godot 4 3D 叙事解谜',
        role: '核心客户端 · TapTap 上线试玩',
        period: '2026.06 — 至今',
        points: [
          '以 16.7ms 帧预算建立 Profiler 排查流程，解决中低端安卓 Stage 切换 145ms 实例化峰值与发热问题：落地 Level 预加载与内存预算回收、搅拌 PaintMap 改由 GPU 计算、移除全屏 3D SubViewport 并将实时阴影由 8192 收敛为预算制。',
          '设计「GPU 型号 → 画质档位」配置表，自动匹配极速/流畅/高清三档并支持持久化覆盖；独立设计 Stage 粒度自动存档（含 schema_version 迁移与云存档解耦层）。',
          '编写 Godot Shader 实现油面波纹与刷子跟随特效，接入 Wwise 音频与 TapTap 防沉迷 SDK，支撑多章节高效迭代。',
        ],
      },
      {
        name: '《一起去取经》· 团结引擎 微信小游戏 2.5D 多人放置 RPG',
        role: '客户端开发 · 微信小游戏 / Android',
        period: '2026.03 — 2026.08',
        points: [
          '基于 Zenject + UniTask + R3 分层架构与 42 张 FlatBuffers 配表，设计 5 层 Addressables 分包（启动包 <2MB、首包预载、高频配置包、5~50MB 章节增量包、活动/渠道包），以三类 Label 隔离依赖并结合 HybridCLR 跑通资源 + 代码双热更新。',
          '重构 InteractStage 支持链式选择、分支与回退；基于 Space / Member / Role 事件流与 R3 响应式同步队伍状态，修复组队角色位置异常。',
          '扩展 GameBuilder 配合 Jenkins 多平台构建，接入 QuickSDK 完成实名认证、防沉迷与版号送审链路。',
        ],
      },
      {
        name: 'AIFriends · Unity 3D AI 角色陪伴应用',
        role: '客户端开发 · LLM + 实时语音',
        period: '2025.08 — 2026.02',
        points: [
          '打通 ASR → LLM 流式输出 → 分句 TTS 边合成边播放 → Audio2Face 口型表情驱动全链路，基于 CancellationToken + UniTask 支持随时语音打断（Barge-in）。',
          '完成 UGC 智能体创建与角色广场全链路，Avatar 按 zip 内容标识版本化增量下载并配合 LRU 缓存淘汰；将聊天记录从单字段 JSON 迁移至 LiteDB 表结构解决多账号串号与查询卡顿。',
          '以相机直出模型 + 天空盒替代 RawImage + RenderTexture 省去常驻 RT 并修复头发飘带抖动；开发 Odin Excel→Sproto 配表工具，封装支付 aar 并接入 Loki + Grafana 埋点与 TestFlight 发版。',
        ],
      },
      {
        name: '《2P连接中》· Unity 双人合作解谜独立游戏',
        role: '主程 · Steam 预约 / B 站 20w+ 播放',
        period: '2025.09 — 2025.12',
        points: [
          '从 0 搭建 Zenject + UniTask + R3 异步响应式框架、Excel→bytes 配表管线与 FMOD 音频系统，实现可恢复玩家/敌人/物理状态的存档点、NavMeshAgent 敌人 AI 与 NodeCanvas 对话系统。',
          '利用 n8n 串联 SVN Webhook → svn diff → LLM 改动解读 → 飞书机器人推送，让策划与美术无需读代码即可掌握每次提交影响；21 天交付 Demo，Steam 商店页开放预约，B 站累计播放 20w+、涨粉 4000+。',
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
        detail: '主修计算机图形学、数据结构与算法、C# 程序设计、游戏引擎原理、虚拟现实技术，具备流畅阅读英文技术文档的能力。',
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
        group: 'AI Native 研发',
        items: ['LLM 流式对话 / ASR / TTS', 'Audio2Face 口型驱动', 'Claude Code / Codex / Cursor', 'n8n AI 自动化工作流'],
      },
    ],
  },

  // ── 完整作品集 & 首页「书票晾绳时间轴」数据 ──
  // 提示：将任意项目截图放入 assets/ 目录并在对应项填入 image: 'assets/xxx.jpg'，
  // 书票卡片就会自动展示你的实机截图；留空则自动渲染专属暖纸藏书票版画插图。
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
      tagline: 'TapTap 上线试玩的 3D 叙事解谜游戏，主导中低端安卓 16.7ms 帧预算优化与 Stage 粒度存档基建。',
      description:
        '围绕手账本记忆叙事展开的 3D 交互解谜作品。独立负责移动端渲染与实例化峰值治理、GPU 型号画质分级表、可迁移版本存档系统及油面波纹等自定义 Shader 效果。',
      highlights: [
        '消除 145ms Stage 切换实例化卡顿，落地 GPU 计算 PaintMap 与阴影预算制',
        '启动自动识别 GPU 型号匹配三档画质，支持手动覆盖持久化',
        '解耦 Stage 粒度自动存档与数据层，预留 TapTap / Steam 云存档接入',
      ],
      tags: ['Godot 4', '性能优化', 'Shader', 'Wwise', 'TapTap'],
      links: [],
    },
    {
      id: 'microworld',
      title: 'MicroWorld 数字世界',
      subtitle: 'Three.js / WebGL & Blender',
      year: '2026',
      dateLabel: '2026.08 — 今',
      category: 'XR 与 3D',
      motif: 'cube',
      tone: 'slate',
      image: '',
      role: '独立策划与开发',
      tagline: '结合 AI Coding 独立完成 10+ 实时 3D 交互与工业孪生场景，科普单篇一夜涨粉约 1000。',
      description:
        '涵盖智慧汽车总装四车间、新能源电芯研发线孪生、大水工厂灌装车间、VOLT 自动化电池工厂与未来智慧农场，建立标准化三视图图鉴与 Blender 场景管线，吸引多个工业客户询单。',
      highlights: [
        '10+ 实时 WebGL / Three.js 交互场景与 Blender 微观视觉实验',
        '《大水工厂》数字孪生科普吸引汽车总装、无人车间等真实工业询单',
      ],
      tags: ['Three.js', 'WebGL', 'Blender', '数字孪生'],
      links: [
        { label: 'GitHub 主页', url: 'https://github.com/goodnighttt335' },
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
      tagline: '微信小游戏启动包控制在 2MB 以内，落地 5 层 Addressables 分包与 HybridCLR 双热更新闭环。',
      description:
        '服务端计算战斗、客户端演出回放的多人放置 RPG。在严苛首包体积与多渠道发行约束下，完成依赖隔离分包、InteractStage 分支回退重构、R3 响应式组队同步及 QuickSDK 合规发版。',
      highlights: [
        '5 层 Addressables 分包 + 三类 Label 依赖隔离，启动包 <2MB',
        'HybridCLR + Addressables 跑通多渠道代码与资源双热更新',
        '重构 InteractStage 支持链式选择、分支与回退，大幅提升剧情配置效率',
      ],
      tags: ['团结引擎', '微信小游戏', 'Addressables', 'HybridCLR'],
      links: [],
    },
    {
      id: '2p-connecting',
      title: '《2P连接中》',
      subtitle: 'Unity · 双人合作解谜独立游戏',
      year: '2025',
      dateLabel: '2025.09 — 12',
      category: '独立游戏',
      motif: 'link',
      tone: 'terracotta',
      image: '',
      role: '主程（独立项目）',
      tagline: '21 天 GameJam 立项演进至 Steam 商店预约，B 站宣发累计播放 20w+、涨粉 4000+。',
      description:
        '从 0 搭建 Zenject + UniTask + R3 客户端框架、FMOD 音频、物理状态存档点与 NavMeshAgent 敌人 AI；并用 n8n + LLM 搭建 SVN 提交自动解读推送流，打通跨职能协作。',
      highlights: [
        'Zenject + UniTask + R3 架构支撑 21 天极速迭代至 Steam 预约版',
        'n8n + SVN Webhook + LLM 自动向飞书播报代码改动影响范围',
        'B 站宣发累计 20w+ 播放、账号涨粉 4000+，入选抖音青芽版本迭代',
      ],
      tags: ['Unity', 'Zenject', 'FMOD', 'n8n + LLM', 'Steam'],
      links: [],
    },
    {
      id: 'aifriends',
      title: 'AIFriends',
      subtitle: 'Unity · 3D AI 角色陪伴应用',
      year: '2025—2026',
      dateLabel: '2025.08 — 26.02',
      category: 'AI 与交互',
      motif: 'voice',
      tone: 'sage',
      image: '',
      role: '客户端开发',
      tagline: '打通 ASR → LLM 流式 → 分句 TTS → Audio2Face 与随时语音打断（Barge-in），落地 UGC 生态。',
      description:
        '面向双端发行的 3D AI 角色陪伴产品。构建低延迟实时语音交互链路、版本化增量缓存 Avatar 管线、LiteDB 本地聊天存储重构及相机直出渲染方案，稳定推送 Android / TestFlight。',
      highlights: [
        'CancellationToken + UniTask 支撑自然流畅的实时语音打断体验',
        '聊天数据迁移至 LiteDB 索引表，彻底解决旧版串号与查询卡顿',
        '相机直出替代常驻 RenderTexture，降低开销并修复头发飘带抖动',
      ],
      tags: ['Unity', 'LLM Streaming', 'Audio2Face', 'LiteDB'],
      links: [],
    },
    {
      id: 'color-resonance',
      title: '《色界共鸣》',
      subtitle: 'Unity · 开拓芯 GameJam',
      year: '2025',
      dateLabel: '2025',
      category: '独立游戏',
      motif: 'prism',
      tone: 'ochre',
      image: '',
      role: '客户端开发',
      tagline: '基于双相机 CullingMask 与 ColorTag 色彩分裂机制的 3D 双人合作解谜演示。',
      description:
        '为红蓝双角色构建差异化可视空间，结合 PhotonView/RPC 多人同步、HFSM 分层敌人 AI、JsonUtility 存档系统与自研关卡碰撞体批量生成工具，在限期赛程内完成高完成度可玩 Demo。',
      highlights: [
        'CullingMask + ColorTag 色彩分裂视野机制，创造差异化合作解谜体验',
        '三层 HFSM 敌人 AI + NavMeshAgent 动态寻路 + Cinemachine 动态镜头',
      ],
      tags: ['Unity', 'GameJam', 'CullingMask', 'Photon'],
      links: [
        { label: 'B 站实机演示', url: 'https://www.bilibili.com/video/BV1MQj4znECy/' },
      ],
    },
    {
      id: 'longyan-vr',
      title: '《龙眼直播》',
      subtitle: 'Pico 4 · Unity VR 全景直播',
      year: '2024—2025',
      dateLabel: '2024.07 — 25.08',
      category: 'XR 与 3D',
      motif: 'vr',
      tone: 'slate',
      image: '',
      role: 'Unity 客户端开发',
      tagline: '面向 Pico 4 的商业 VR 全景直播客户端，独立完成登录、全景拉流、实时语音与商店上架。',
      description:
        '基于 UGUI + MVC 架构实现账号、直播大厅与个人资料体系，接入 AVProVideo 全景视频拉流、Agora RTM 聊天语音及 Pico 支付与内容安全审核，结合图集与对象池完成 VR 端性能优化。',
      highlights: [
        '独立通过 Pico 应用商店审核并正式上架发售',
        'SpriteAtlas 图集、对象池与自定义 Shader 优化 VR 端 DrawCall',
      ],
      tags: ['Unity', 'Pico VR', 'AVProVideo', 'MVC'],
      links: [
        { label: 'Pico 应用商店', url: 'https://store.picoxr.com/cn/detail/1/7450340155757903907' },
      ],
    },
    {
      id: 'lbe-ar-exhibits',
      title: '《文明一万年》&《欧洲骑士展》',
      subtitle: 'Unity · LBE 大空间 & Rokid AR',
      year: '2024—2025',
      dateLabel: '2024 — 2025',
      category: 'XR 与 3D',
      motif: 'arch',
      tone: 'sage',
      image: '',
      role: 'Unity 客户端与现场交付',
      tagline: '落地武汉、三明、深圳南山与甘肃场馆的 VR 大空间与 AR 展项，自研可视化动线编辑器。',
      description:
        '基于 Photon 状态同步与 XLua + AB 热更新支撑大空间多人同场体验与多端场控；自研 Timeline 动线编辑器与分点位贴图压缩打包工具，成功完成多城客户现场交付。',
      highlights: [
        'LBE 大空间《文明一万年》落地武汉、三明；Rokid AR《欧洲骑士展》落地深圳南山、甘肃',
        '自研可视化剧情动线编辑器与贴图数组序列化工具，降低策划配置与运行时开销',
      ],
      tags: ['Pico LBE', 'Rokid AR', 'Photon', 'XLua'],
      links: [
        { label: '飞书作品集', url: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c' },
      ],
    },
  ],

  // ── 关于与志趣页数据（#/about） ──
  about: {
    paragraphs: [
      '我叫张景润，网名「良夜」，英文名 Kent。本科毕业于江南大学数字媒体技术专业，目前生活与工作在上海，是一名游戏客户端开发工程师。',
      '我的工作横跨 Unity、团结引擎与 Godot 4，也做过 XR 线下大空间、AI 实时语音陪伴应用和独立游戏。比起只写“能跑的代码”，我更在意技术背后的人文质感——画面是否顺滑、交互是否体贴、一个细节能不能让人在某个瞬间觉得“真有意思”。',
      '写代码之外，阅读与写作陪我走了很长的路。高中时曾以本名在《科幻世界》2020 年第 1 期发表科幻短篇《天空之城》；这些年依然保持大量阅读历史、小说与人文社科的习惯，也喜欢拿相机记录城市里的光影与日常碎片。',
    ],
    principles: [
      { title: '人文与科技的交汇', text: '技术应当服务于人。好的工程不止于指标，还需要审美、叙事与克制的表达。' },
      { title: '先做出来，再完善', text: '降低启动阻力，先交付一个能运行的真实版本，在反馈与迭代里把它打磨到发光。' },
      { title: '保持简单与独立判断', text: '善用 AI 工具放大创造力，但永远保留基本功与第一性思考，不把简单问题做成复杂系统。' },
    ],
    writings: [
      {
        meta: '已发表 · 科幻世界 2020 年第 1 期',
        title: '《天空之城》',
        note: '高中时期以本名发表的科幻短篇：讲述机器人士兵为抵达「浮岛」而战，最终发现真相的寓言。当期编辑评语：“结构精巧，语言简练”。',
      },
      {
        meta: '阅读记录 · 累计 1200+ 小时',
        title: '历史、小说与人文社科',
        note: '长期在微信读书等平台记录读书批注（累计约 1.9 万点赞）。读《乔布斯传》时尤爱关于直觉、审美与人文科技交汇的章节。',
      },
      {
        meta: '内容表达 · 读世界，造世界',
        title: '技术分享、3D 孪生与生活观察',
        note: '在 B 站、小红书与抖音分享 Unity / 数媒实战、数字孪生演示与独立游戏幕后，把真实的工程与思考沉淀成可复用的公开作品。',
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
      blurb: '四年本科学习，主修计算机图形学、数据结构、C# 与游戏引擎原理，获二等奖学金与 CET-6 612。',
      leaves: [
        { title: '图形学与引擎基础', year: '2021 — 2023', text: '系统学习 C#、数据结构与计算机图形学，开始亲手构建交互与游戏原型。' },
        { title: '数据产品实习经历', year: '2023', text: '接触 SQL / Python 与数据分析工具，建立起用数据辅助产品决策的视角。' },
      ],
    },
    {
      key: 'xr',
      name: 'XR 空间交互与文旅研发',
      start: '2024-07-01',
      end: '2025-08-01',
      span: '2024.07 — 2025.08',
      tone: 'ochre',
      more: '#/works',
      blurb: '负责 Unity VR/AR 客户端架构、Photon 多人同步、XLua 热更新与多城线下文旅场馆交付。',
      leaves: [
        { title: '《龙眼直播》上架 Pico 商店', year: '2024 — 2025', text: '独立完成 VR 全景直播客户端核心功能、支付与商店审核上架。' },
        { title: '《文明一万年》与《欧洲骑士展》落地', year: '2025', text: '完成武汉、三明、深圳南山及甘肃等多地 LBE 大空间与 Rokid AR 场馆交付。' },
      ],
    },
    {
      key: 'game-ai',
      name: '多引擎游戏与 AI 互动研发',
      start: '2025-08-01',
      end: 'now',
      span: '2025.08 — 今',
      tone: 'terracotta',
      more: '#/resume',
      blurb: '横跨 Unity、团结引擎与 Godot 4 三引擎，攻坚 16.7ms 帧预算优化、双热更新与 AI 实时语音交互。',
      leaves: [
        { title: 'AIFriends 3D 实时语音陪伴', year: '2025.08 — 2026.02', text: '打通 ASR → LLM 流式 → TTS → Audio2Face 与 Barge-in 打断，落地 UGC 生态。' },
        { title: '《一起去取经》微信小游戏双热更', year: '2026.03 — 2026.08', text: '实现 2MB 以内启动包、5 层 Addressables 分包与 HybridCLR 代码资源双热更新。' },
        { title: '《外婆的手账本》TapTap 试玩上线', year: '2026.06 — 今', text: '主导 Godot 4 移动端性能攻坚、GPU 画质分级与 Stage 粒度存档基建。' },
      ],
    },
  ],

  vines: [
    { label: '游戏与造物', title: '游戏客户端与独立开发', text: '从 GameJam 到商业上线，持续亲手搭建框架、打磨手感与性能优化。', more: '#/works' },
    { label: '3D 与视觉', title: 'XR、WebGL 与 Blender', text: '探索实时 3D 交互、工业数字孪生与微观场景的视觉叙事。', more: '#/works' },
    { label: '阅读写作', title: '阅读、科幻与文字记录', text: '长期阅读历史与人文社科，相信清晰的文字本身就是最好的界面。', more: '#/about' },
  ],

  marks: [
    { vine: '阅读写作', date: '2020-01-15', title: '《天空之城》刊发于《科幻世界》', text: '高中时期以本名发表于《科幻世界》2020 年第 1 期，获编辑评价“结构精巧，语言简练”。' },
    { vine: '游戏与造物', date: '2025-11-15', title: '《2P连接中》B 站 20w+ 播放 & Steam 预约', text: '21 天 GameJam 主程立项并推进至 Steam 商店页预约，搭建 n8n + LLM 团队自动化协作流。' },
    { vine: '3D 与视觉', date: '2026-09-10', title: '启动 MicroWorld 实时 3D 交互系列', text: '结合 AI Coding 与 Three.js / Blender 完成 10+ 实时 3D 场景，吸引多个工业客户询单。' },
  ],
};
