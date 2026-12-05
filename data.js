/*
 * =====================================================================
 * 张景润（良夜）个人网站配置文件（data.js）
 * 已完成脱敏与逐项技术拷打核实：不含手机号、不含具体公司名、零虚构
 * =====================================================================
 */

window.SITE = {
  name: '张景润',
  alias: '良夜',
  enName: 'KENT',
  role: '游戏客户端开发',
  tagline: '游戏开发 | AI产品经理 | 小说家',
  heroHeadline: '良夜，',
  heroGreeting: '用技术写一首人文诗。',
  heroIntro:
    '数字媒体技术工学学士学位，Unity、UE、Godot 多端商业引擎客户端开发工程师。数据产品经理背景，目前专注于 AI 应用产品开发。',
  heroTags: 'AIGC x 3D | 交互可视化 | 数字人文 | 数字孪生',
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
      desc: '整理了近两年做过的 8 个项目，包括具身仿真、商业客户端、AI 交互和 XR / 3D。',
    },
    {
      num: '03',
      route: '#/about',
      title: '关于我',
      desc: '工作之外的一些事、以前写过的小说、平时看什么，以及联系方式。',
    },
  ],

  // ── 简历数据（#/resume，已脱敏并逐项核实） ──
  resume: {
    headline: '2 年+ Unity / 团结引擎 / Godot 4 多端商业客户端经验，擅长架构搭建、工具链建设与底层性能优化',
    summary:
      '先后在游戏与 AI 互动团队、XR 空间交互团队担任核心客户端与主程，完整参与《外婆的手账本》《一起去取经》、AIFriends、浙江博物馆《浙江一万年》AR 展及《欧洲骑士展》AR 展，并独立完成《龙眼直播》Pico 商店上架。具备多引擎架构设计、底层渲染与性能调优、工具链建设及 AI 协同研发经验。',

    experience: [
      {
        period: '2025.08 — 至今',
        org: '游戏与 AI 互动娱乐团队',
        title: '游戏客户端开发工程师 / 主程',
        location: '上海',
        highlights: [
          '先后负责 3 款不同引擎商业项目的客户端研发：Godot 4 叙事互动料理游戏《外婆的手账本》（主程，TapTap 上线试玩）、团结引擎微信小游戏《一起去取经》、Unity 3D AI 角色陪伴应用 AIFriends。',
          '主导叙事交互框架、Widget 层 UI Router、Actor 角色与 Team 组队系统等核心模块搭建，推进 Vulkan/GL 后端降级、硬解视频插件重写、分帧 Shader 预热防 PSO 卡顿、微信小游戏分包热更新及大模型流式语音接入。',
          '基于 SDD（Spec-Driven Development）落地项目级 AI 辅助开发工作流，并建设贴图导出、Sproto 配表与 Jenkins 多端构建等工程化工具链。',
        ],
      },
      {
        period: '2024.07 — 2025.08',
        org: 'XR 空间交互与文旅科技团队',
        title: 'Unity 客户端开发',
        location: '厦门 / 上海',
        highlights: [
          '负责 Rokid AR 文旅展项与 Pico VR 商业应用客户端开发，完成 Image Tracking 图像识别定位、SLAM 空间锚点对齐、Timeline 事件编排及语音/手势多模态交互。',
          '自研 AssetBundle 分点位自动打标构建工具与 Texture2DArray 贴图数组序列动画工具，落地合批、LOD 与离场资源卸载等眼镜端性能优化。',
          '独立完成 VR 全景直播《龙眼直播》Pico 商店提审上架，并完成浙江博物馆之江馆区、深圳南山及甘肃多地线下展馆的现场部署与暗光反光漂移调优。',
        ],
      },
    ],

    keyProjects: [
      {
        name: '《外婆的手账本》· Godot 4 3D 叙事互动料理游戏',
        role: '客户端主程 · TapTap 上线试玩',
        period: '2026.06 — 至今',
        points: [
          '核心架构与 AI 研发流：从 0 搭建 Level–Stage–Interaction 三层叙事交互框架与可版本迁移的 Stage 粒度存档系统；基于 SDD（Spec-Driven Development，规范驱动开发）构建整套项目级 AI 协同开发工作流，统一架构约束与验收标准。',
          '工具链与多端发行：开发 Godot 贴图自动化构建与导出流水线；完成 Wwise 音频引擎集成，以及 TapTap / Steam SDK 接入与多端打包上架发布。',
          '渲染管线与底层性能优化：针对中低端机型落地 Vulkan / OpenGL ES 图形后端自动降级策略与 GPU 机型画质分级；重写视频播放插件并对接底层 SDK 实现硬件解码；设计分帧 Shader 预热机制规避运行时 PSO 编译卡顿，配合资源预加载与内存回收解决移动端卡顿与发热。',
        ],
      },
      {
        name: '《一起去取经》· 团结引擎 微信小游戏 2.5D 多人放置 RPG',
        role: '核心客户端 · 微信小游戏 / Android',
        period: '2026.03 — 2026.08',
        points: [
          '微信小游戏包体与资源热更新：结合小游戏首包与冷启动限制，落地 WASM 代码分包、Brotli 压缩、引擎模块裁剪及首屏分帧初始化；按加载时机与渠道拆分为 5 层 Addressables 分包（启动包 < 2MB），通过多维 Label 隔离依赖，基于 Addressables + CDN 实现资源动态热更新。',
          'UI 架构与内存管理：实现基于 Widget 层的 UI 面板 Router，统一负责面板打开、关闭、导航栈回退与弹窗互斥，解耦业务与具体 UI 脚本；抽离公共区域为可复用 Widget，配合 UI Panel LRU 缓存统一管理失活、回收与资源释放。',
          'Actor 角色与 Team 组队系统：在 Zenject + UniTask + R3 架构及 Protobuf / FlatBuffers 协议配表体系下，将玩家、队友、怪物统一抽象为 Actor 实体，实现数据与表现分离、动画/移动/技能组件化与对象池回收；负责 Team 组队系统的前后端 Protobuf 协议联调、队伍状态同步及 Actor 联动改写。',
          '多端构建流水线：扩展 GameBuilder 联动 Jenkins 搭建微信小游戏与 Android 双端自动打包流程，统一处理微信转换插件配置、CDN 增量上传、平台宏与 SDK 适配层（QuickSDK 合规与版号送审）及配表自动导出校验。',
        ],
      },
      {
        name: 'AIFriends · Unity 3D 多模态 AI 角色陪伴应用',
        role: '核心客户端 · Android / iOS TestFlight',
        period: '2025.08 — 2026.02',
        points: [
          '大模型流式对话与实时语音表现：基于 WebSocket 接入大模型流式文本输出，实现 Chunk 分块缓冲与按句切分 → 分句 TTS 边收边播，驱动 BlendShape 口型与表情同步；设计 Agent 行为状态机统一管理待机、倾听、思考、播报及随时语音打断，并接入记忆上下文模块。',
          '3D Actor 换装与渲染/数据优化：构建 3D Actor 角色系统，通过骨骼挂点动态加载 Prefab 实现换装；手动将角色展示由 RawImage + RenderTexture 重构为相机直出 3D 模型 + 天空盒，省去常驻 RT 显存与额外渲染 Pass；实现 Avatar 资源 LRU 缓存淘汰，并将聊天记录迁至 LiteDB 建索引表解决多账号隔离与查询慢的问题。',
          '商业化、UGC 与工程基建：负责 UGC 角色广场、邮件系统及点券/月卡商业化逻辑，完成 Android（微信/支付宝）/ iOS（IAP）双端原生支付 SDK 接入与服务端验单流程；搭建 Sproto 配表工具、接入 Loki + Grafana 埋点日志，并通过 Jenkins 维护双端自动构建与 TestFlight 发版。',
        ],
      },
      {
        name: '《浙江一万年》&《欧洲骑士展》· Rokid AR 文旅展项',
        role: 'Unity 客户端开发与现场交付 · 浙江博物馆 / 深圳 / 甘肃',
        period: '2024.07 — 2025.08',
        points: [
          '空间定位与演出编排：基于 Image Tracking（图像识别定位）与 SLAM 空间锚点对齐，结合 Timeline + 事件驱动编排展位特效、语音讲解与文物交互节奏，集成语音与手势识别，支撑良渚玉琮光柱、兰亭青绿山水及骑士盔甲 3D 结构拆解等空间交互。',
          '自研工具链与眼镜端优化：开发 AssetBundle 分点位自动打标构建工具及 Texture2DArray（贴图数组）序列动画打包工具以降低运行时 CPU 占用；落地离场点位资源自动卸载、合批（Batching）、LOD 与 PBR 材质/粒子开销控制。',
          '多城现场交付：完成浙江博物馆之江馆区、深圳南山及甘肃多地场馆部署，针对现场暗光与玻璃展柜反光导致的识图波动和空间锚点漂移做专项调优与现场交付。',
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
        items: ['C#', 'Unity / 团结引擎 (UGUI/URP/Timeline)', 'Godot 4 (GDScript)', 'UE (了解)', 'Lua / C++ (了解)', 'Three.js / WebGL'],
      },
      {
        group: '客户端架构',
        items: ['Level-Stage-Interaction', 'Widget UI Router', 'Actor 实体组件化', '状态机 / 事件驱动', 'Zenject / UniTask / R3'],
      },
      {
        group: '渲染与性能优化',
        items: ['Vulkan / GL 后端降级', '分帧 Shader 预热 (PSO)', '硬件解码插件重写', 'UI / 资源 LRU 缓存', '合批 / LOD / Texture2DArray'],
      },
      {
        group: '包体、热更新与工具链',
        items: ['微信小游戏 WASM 分包与裁剪', 'Addressables + CDN 热更新', 'XLua / AB 分点位工具', 'Godot 贴图导出流水线', 'Odin / GameBuilder / Jenkins'],
      },
      {
        group: '网络、数据与商业化',
        items: ['WebSocket / HTTP', 'Protobuf / Sproto / FlatBuffers', 'LiteDB 索引存储', 'Loki + Grafana', 'Android / iOS IAP / TapTap / Steam / QuickSDK / Wwise'],
      },
      {
        group: 'AI 应用与研发流',
        items: ['LLM Streaming / Chunk 分句 TTS', 'BlendShape 口型驱动', 'Agent 行为状态机 / 记忆上下文', 'SDD (Spec-Driven Development)', 'AI Coding 工作流'],
      },
    ],
  },

  // ── 作品集 & 首页书票数据（8 项） ──
  works: [
    {
      id: 'arm-vlm-sim',
      title: '具身机械臂 VLM 仿真',
      subtitle: 'Three.js / WebGL · URDF 6-DOF · IK · VLM',
      year: '2026',
      dateLabel: '2026.12',
      category: 'AI 与交互',
      motif: 'cube',
      tone: 'terracotta',
      image: 'assets/arm-vlm.jpg',
      role: '独立设计开发（MicroWorld 20）',
      tagline: 'WebGL 6 轴机械臂仿真与 VLM 指令控制台，实现标准 URDF 解析、6-DOF 解析逆运动学（IK）、Sim2Real 域随机化及多模态大模型动作规划。',
      description:
        '围绕具身智能仿真需求构建的网页端轻量仿真环境：内置 ROS Z-up 标准 6 轴机械臂 URDF 描述与解析器、0.00mm 级解析逆运动学与平滑抓取轨迹规划，支持零密钥本地语义指令与真实 Gemini / OpenAI 兼容多模态 VLM 截图规划，并集成 Sim2Real 光照/位姿域随机化与 ROS2 风格 Topic 遥测日志。',
      highlights: [
        '内置标准 ROS Z-up 6-DOF + 两指平行夹爪 URDF 描述文件（可查看与导出 .urdf），Browser 端实时构建关节运动链',
        '几何解析 6-DOF 逆运动学（IK）+ 正运动学（FK）校验与多阶段防碰撞抓取轨迹规划，支持点击台面定点与 6 轴滑块控制',
        '双模式 VLM 规划链路（内置零密钥规划器 + 远程多模态 API 实时截屏上传）与 Sim2Real 域随机化、ROS2 Topic 日志',
      ],
      tags: ['URDF 6-DOF', '逆运动学 IK', 'VLM Agent', 'Sim2Real', 'Three.js'],
      links: [
        { label: '在线 3D 体验', url: './demos/arm-vlm/' },
        { label: 'GitHub', url: 'https://github.com/goodnighttt335/goodnighttt335.github.io/tree/main/demos/arm-vlm' },
      ],
    },
    {
      id: 'grandma-journal',
      title: '《外婆的手账本》',
      subtitle: 'Godot 4 · 3D 叙事互动料理游戏',
      year: '2026',
      dateLabel: '2026.06 — 今',
      category: '商业客户端',
      motif: 'journal',
      tone: 'terracotta',
      image: 'assets/grandma-journal.png',
      imageFit: 'contain',
      role: '客户端主程',
      tagline: 'Godot 4 叙事互动料理游戏，担任客户端主程，主导 Level–Stage–Interaction 框架、SDD 规范驱动 AI 开发流、多端工具链及 Vulkan/GL 降级与分帧 Shader 预热优化。',
      description:
        'TapTap 上线试玩的 3D 叙事互动料理游戏。作为客户端主程从 0 搭建三层叙事交互架构与基于 SDD 的 AI 协同研发流程，负责贴图构建导出流水线、Wwise 与 TapTap/Steam 多端接入，以及底层渲染与硬件解码性能优化。',
      highlights: [
        '搭建 Level–Stage–Interaction 叙事交互框架与可版本迁移 Stage 存档，基于 SDD 落地 AI 协同研发流',
        '开发 Godot 贴图构建导出流水线，完成 Wwise、TapTap / Steam SDK 接入与多端上架发布',
        '实现 Vulkan/GL 图形后端自动降级、重写视频播放插件实现硬件解码，以及分帧 Shader 预热防 PSO 卡顿',
      ],
      tags: ['Godot 4', '主程', 'SDD', 'Vulkan/GL 降级', 'PSO 预热', 'Wwise'],
      links: [
        { label: 'TapTap', url: 'https://www.taptap.cn/app/871924?os=pc' },
        { label: 'Steam 商店页', url: 'https://store.steampowered.com/app/4835010/%E5%A4%96%E5%A9%86%E7%9A%84%E6%89%8B%E8%B4%A6%E6%9C%AC/' },
      ],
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
      image: 'assets/microworld.jpg',
      role: '独立开发',
      tagline: '结合 AI Coding 独立完成的 10+ 实时 WebGL 微观世界与工业产线数字孪生交互场景。',
      description:
        '涵盖《栖境》微观世界系列，以及智慧汽车总装四车间、新能源电芯研发线、灌装车间与自动化电池工厂等实时交互数字孪生，沉淀了 Blender 与 WebGL 的标准化场景与资产规范，并带来多个真实工业客户询单。',
      highlights: [
        '独立构建 10+ 浏览器端实时 3D 交互与工业产线仿真场景（支持拆解、视角切换与产线状态控制）',
        '建立 Blender 坐标系防穿模规范与三视图资产图鉴，技术演示获单篇千粉并转化真实工业询单',
      ],
      tags: ['Three.js', 'WebGL', 'Blender', '数字孪生', 'AI Coding'],
      links: [
        { label: 'GitHub', url: 'https://github.com/goodnighttt335' },
      ],
    },
    {
      id: 'journey-west',
      title: '《一起去取经》',
      subtitle: '团结引擎 · 微信小游戏 2.5D 多人放置 RPG',
      year: '2026',
      dateLabel: '2026.03 — 08',
      category: '商业客户端',
      motif: 'cloud',
      tone: 'ochre',
      image: 'assets/journey-west.jpg',
      role: '核心客户端',
      tagline: '团结引擎微信小游戏放置 RPG，负责 WASM 分包与 2MB 内 Addressables 资源热更、基于 Widget 层的 UI Router、Actor/Team 系统及多端 CI 构建。',
      description:
        '面向微信小游戏与 Android 双端发行的 2.5D 多人放置 RPG。主导小游戏冷启动分包裁剪与 CDN 资源热更新、Widget 层 UI Router + LRU 内存回收、Actor 角色抽象与 Team 组队协议同步，以及 GameBuilder + Jenkins 双端自动打包。',
      highlights: [
        '落地 WASM 代码分包、Brotli 压缩、模块裁剪与 5 层 Addressables 分包（启动包 < 2MB）+ CDN 热更新',
        '实现基于 Widget 层的 UI 面板 Router（导航栈回退、弹窗互斥、公共 Widget 复用）并结合 UI Panel LRU 回收资源',
        '抽象 Actor 实体（数据表现分离、组件化与对象池）并完成 Team 组队 Protobuf 协议联调与状态同步',
      ],
      tags: ['团结引擎', '微信小游戏', 'WASM 分包', 'Widget Router', 'Actor/Team', 'Protobuf'],
      links: [],
    },
    {
      id: 'aifriends',
      title: 'AIFriends',
      subtitle: 'Unity · 3D 多模态 AI 角色陪伴应用',
      year: '2025—2026',
      dateLabel: '2025.08 — 26.02',
      category: 'AI 与交互',
      motif: 'voice',
      tone: 'sage',
      image: 'assets/aifriends.jpg?v=20261204-11',
      role: '核心客户端',
      tagline: 'Unity 3D AI 角色陪伴应用，负责 WebSocket 大模型流式对话、Chunk 分句 TTS 与 BlendShape 口型驱动、Agent 状态机、3D Actor 换装及双端商业化接入。',
      description:
        '面向 Android 与 iOS TestFlight 发行的 3D AI 角色陪伴产品。打通 WebSocket 流式文本与分句 TTS 播报、状态机语音打断、记忆上下文与 3D Actor 挂点换装，重构相机直出渲染与 LiteDB 本地存储，并完成双端支付与 Sproto/Jenkins 工具链。',
      highlights: [
        'WebSocket 大模型流式文本 + Chunk 分块分句 TTS 边收边播 + BlendShape 口型驱动 + Agent 行为状态机打断',
        '3D Actor 骨骼挂点动态换装，手动重构相机直出替代 RawImage + RT，落地 Avatar LRU 缓存与 LiteDB 索引表',
        '完成 UGC 广场、邮件、点券/月卡及 Android/iOS 双端原生支付验单，搭建 Sproto 配表与 Loki+Grafana 监控',
      ],
      tags: ['Unity', 'LLM Streaming', 'BlendShape', 'Agent 状态机', 'LiteDB', '双端支付'],
      links: [
        { label: 'TapTap', url: 'https://www.taptap.cn/app/771203?os=android' },
        { label: 'App Store', url: 'https://apps.apple.com/cn/app/aifriends/id6751378256' },
      ],
    },
    {
      id: 'zhejiang-ar',
      title: '《浙江一万年》AR 展',
      subtitle: 'Rokid AR · 浙江博物馆之江馆区',
      year: '2025',
      dateLabel: '2025',
      category: 'XR 与 3D',
      motif: 'arch',
      tone: 'sage',
      image: 'assets/zhejiang-ar.jpg?v=20261204-11',
      role: 'Unity 客户端与现场交付',
      tagline: '落地浙江博物馆之江馆区的 Rokid AR 展项，负责 Image Tracking + SLAM 空间锚点对齐、Timeline 事件演出编排、眼镜端合批/LOD 优化及暗光反光调优。',
      description:
        '面向大型博物馆实景展柜的 Rokid AR 空间计算展项。基于图像识别与 SLAM 锚点实现虚实对齐，用 Timeline + 事件编排良渚玉琮光柱与兰亭山水等互动演出，并在暗光与玻璃反光环境下完成现场调优与稳定交付。',
      highlights: [
        '落地 Image Tracking 图像识别 + SLAM 空间锚点对齐，解决展馆暗光与玻璃反光导致的识图波动和漂移',
        '基于 Timeline + 事件驱动编排空间特效与讲解交互，落地分点位 AB 包卸载、合批与 LOD 性能优化',
      ],
      tags: ['Unity', 'Rokid AR', 'Image Tracking', 'SLAM 锚点', 'Timeline', '合批/LOD'],
      links: [
        { label: '人民网报道', url: 'http://ent.people.com.cn/n1/2025/1004/c1012-40576622.html' },
        { label: '飞书作品集', url: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c' },
      ],
    },
    {
      id: 'knight-ar',
      title: '《欧洲骑士展》AR 展',
      subtitle: 'Rokid AR · 深圳南山 / 甘肃落地',
      year: '2024—2025',
      dateLabel: '2024 — 2025',
      category: 'XR 与 3D',
      motif: 'prism',
      tone: 'ochre',
      image: 'assets/knight-ar.jpg',
      role: 'Unity 客户端与现场交付',
      tagline: '多城落地的 Rokid AR 展项，自研分点位 AB 包构建与 Texture2DArray 贴图数组工具，实现骑士盔甲 3D 结构拆解与语音/手势交互。',
      description:
        '面向深圳南山与甘肃场馆落地的文物交互 AR 展项。自研分点位 AB 包自动打标与 Texture2DArray 序列动画打包工具以降低眼镜端 CPU 占用，结合 PBR 材质优化、Timeline 事件编排与语音/手势识别完成现场交付。',
      highlights: [
        '自研 AB 分点位构建工具与 Texture2DArray 贴图数组打包工具，替代传统序列帧降低运行时 CPU 开销',
        '结合 Image Tracking / SLAM 锚点、语音与手势识别呈现骑士盔甲 3D 拆解，完成深圳南山与甘肃场馆交付',
      ],
      tags: ['Unity', 'Rokid AR', 'Texture2DArray', 'AB 工具链', '手势与语音'],
      links: [
        { label: '深圳市政府官网报道', url: 'https://www.sz.gov.cn/szzt2010/szwtt/wthd/content/post_12077450.html' },
        { label: '飞书作品集', url: 'https://ccnglz14nh7j.feishu.cn/wiki/I7ZewCvTrikOWbkJPuZcTN41n3c' },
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
      tagline: 'Pico 4 VR 全景直播商业客户端，独立完成 UGUI + MVC 架构、AVProVideo 全景拉流、Agora 实时语音及 Pico 应用商店提审上架。',
      description:
        '面向 Pico 4 的商业 VR 全景直播客户端。独立搭建登录、直播大厅与个人中心模块，集成全景视频拉流、实时语音聊天、Pico 支付与内容安全审核，结合 SpriteAtlas 图集、对象池与自定义 ShaderGraph 优化头显端渲染。',
      highlights: [
        '独立完成客户端开发与 Pico 应用商店审核上架',
        '结合 Profiler 热点排查，通过 SpriteAtlas 图集、对象池与自定义 Shader 压低 VR 端 DrawCall',
      ],
      tags: ['Unity', 'Pico VR', 'AVProVideo', 'MVC', '商店上架'],
      links: [],
    },
  ],

  // ── 关于页数据（#/about） ──
  about: {
    paragraphs: [
      '我是张景润，网名良夜，英文名 Kent。现在在上海做多端游戏客户端与 AI 应用产品开发，也有数据产品经理背景。',
      '工作之外长期做阅读、摄影、小说写作和自媒体内容表达，把技术、3D 演示与人文观察做成公开作品。有合作、岗位机会或想交流，可以直接写信给我。',
    ],
    highlights: [
      {
        label: '自媒体与内容传播',
        metric: '278w+ 播放',
        detail: '抖音《大理论时代》系列合集累计播放 278w+、账号累计获赞 12.5w+；曾承接品牌商业合作，3D 数字孪生演示直接带来多个汽车总装与无人车间真实工业询单。',
      },
      {
        label: '技术干货与社区',
        metric: '1300+ 单篇赞',
        detail: '在小红书与 B 站分享数字媒体、Unity 客户端实战与 AI + 3D 交互演示，《数媒生自救计划（一）：Unity》获 1300+ 赞，技术演示类笔记持续高收藏。',
      },
      {
        label: '出版与阅读积累',
        metric: '1200h+ 阅读',
        detail: '以本名在《科幻世界》2020 年第 1 期发表短篇科幻《天空之城》；微信读书累计阅读 1200+ 小时、获赞 1.9w+，偏爱历史、小说与人文社科。',
      },
      {
        label: '语言与复合背景',
        metric: 'CET-6 612',
        detail: 'CET-4 596 / CET-6 612，可流畅阅读英文技术文档与论文；横跨游戏客户端、数据产品、AI 应用与 3D 交互可视化，习惯从产品和体验两端看问题。',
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
      blurb: '做 Unity VR / AR 客户端开发、Image Tracking + SLAM 空间锚点、AB 分点位与贴图数组工具链及多城线下交付。',
      leaves: [
        { title: '《龙眼直播》上架 Pico 商店', year: '2024 — 2025', text: '独立完成 VR 全景直播客户端开发、支付接入和商店审核上架。' },
        { title: '《浙江一万年》与《欧洲骑士展》落地', year: '2025', text: '先后在浙江博物馆之江馆区、深圳南山和甘肃完成 Rokid AR 展项部署与暗光反光调优。' },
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
      blurb: '先后用 Unity、团结引擎和 Godot 4 做商业客户端与主程，覆盖多端架构、底层性能优化、工具链与大模型流式交互。',
      leaves: [
        { title: 'AIFriends 3D 语音陪伴', year: '2025.08 — 2026.02', text: '打通 WebSocket 流式文本与分句 TTS、Agent 状态机打断、3D Actor 换装、LiteDB 存储及双端支付。' },
        { title: '《一起去取经》微信小游戏', year: '2026.03 — 2026.08', text: '落地 WASM 分包与 2MB 内 Addressables 资源热更、Widget 层 UI Router + LRU 及 Actor/Team 系统。' },
        { title: '《外婆的手账本》客户端主程', year: '2026.06 — 今', text: '搭建 Level-Stage-Interaction 框架与 SDD 开发流，落地 Vulkan/GL 降级、硬件解码插件与分帧 Shader 预热。' },
      ],
    },
  ],

  vines: [
    { label: '写游戏', title: '多引擎游戏客户端开发', text: '从 Unity 到团结引擎再到 Godot 4，持续打磨客户端架构、工具链与底层性能。', more: '#/works' },
    { label: '折腾 3D', title: 'XR、WebGL 与 Blender', text: '除了游戏引擎，也喜欢用 Three.js 和 Blender 做微观世界和工业数字孪生场景。', more: '#/works' },
    { label: '看书拍照', title: '阅读、写作与摄影', text: '长期看书、偶尔拍照和写东西，算是写代码之外的另一种记录方式。', more: '#/about' },
  ],

  marks: [
    { vine: '看书拍照', date: '2020-01-15', title: '《天空之城》发表在《科幻世界》', text: '高中写的一篇短篇科幻，刊发在《科幻世界》2020 年第 1 期。' },
    { vine: '写游戏', date: '2025-01-20', title: '《龙眼直播》正式上架 Pico 商店', text: '独立完成客户端核心模块与商店审核上架。' },
    { vine: '折腾 3D', date: '2026-09-10', title: '开始做 MicroWorld 3D 场景', text: '业余做了 10+ 个 Three.js / Blender 实时交互场景，还接到了几个真实的工业询单。' },
  ],
};
