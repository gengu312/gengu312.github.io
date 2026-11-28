export interface RepoLink {
  label: string;
  url: string;
  demoUrl?: string;
}

export type PreviewVariant =
  | 'uu-remote-suite'
  | 'agent-config-panels'
  | 'buy-research-wheel'
  | 'reid-rv1126b'
  | '3d-vision-demos'
  | 'apps-everyday-craft';

export interface ProjectItem {
  id: PreviewVariant;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  category: 'agent-mcp' | 'vision-3d' | 'apps-tools';
  spanClass: string;
  summary: string;
  notes: string[];
  stack: string[];
  repos: RepoLink[];
}

export interface StackCategory {
  code: string;
  icon: 'agent' | 'backend' | 'frontend' | 'vision';
  title: string;
  subtitle: string;
  items: Array<{
    name: string;
    icon: string;
  }>;
}

export interface MarqueeTechItem {
  name: string;
  tag: string;
  icon: string;
}

export interface NebulaNode {
  id: string;
  label: string;
  cluster: 'agent' | 'vision' | 'fullstack';
  role: string;
  desc: string;
  url?: string;
  weight?: number;
}

export const PROFILE = {
  name: 'GenGu',
  handle: 'gengu312',
  avatar: '/avatar.jpg',
  tagline: 'Developer · AI Agent & Full-Stack Tinkerer',
  headline: '喜欢把工作流里的痛点，亲手写成趁手的小工具。',
  bio: '日常写 Python、TypeScript 与 Java，折腾 AI Agent 协同工具、MCP 桥接器、全栈 Web 应用，偶尔也玩玩多摄视觉、嵌入式开发板和原生小应用。这里记录我公开在 GitHub 上的个人实验与造物。',
  email: 'gzh31266@gmail.com',
  github: 'https://github.com/gengu312',
  siteUrl: 'https://gengu312.github.io',
  statusText: 'BUILDING TOOLS & SMALL EXPERIMENTS',
} as const;

export const FOCUS_AREAS = [
  {
    code: '01 // AGENT & MCP',
    icon: 'agent',
    title: '人机协同与工作流',
    desc: '围绕日常 Coding Agent 体验，编写远程控制 MCP 桥接、配额看板与实用 Skill。',
  },
  {
    code: '02 // WEB & BACKEND',
    icon: 'backend',
    title: '全栈与自托管应用',
    desc: '用 Python / Spring Boot / React / Astro 构建结构干净、开箱即用的个人工具站与服务。',
  },
  {
    code: '03 // VISION & EDGE',
    icon: 'vision',
    title: '视觉与板端硬件实验',
    desc: '动手验证双摄目标重识别、RV1126B 嵌入式 Linux/NPU 板端脚本以及 WebGL 可视化。',
  },
  {
    code: '04 // EVERYDAY CRAFT',
    icon: 'frontend',
    title: '跨端与桌面效率小品',
    desc: '从 HarmonyOS Next 原生手记、React Native 应用到 IDEA 插件与桌面热键脚本。',
  },
] as const;

export const STACK_GROUPS: StackCategory[] = [
  {
    code: 'LAYER // 01',
    icon: 'agent',
    title: 'Agent & Automation',
    subtitle: '协议桥接、工作流技能与跨端自动化脚本',
    items: [
      { name: 'MCP (Model Context Protocol)', icon: 'mcp' },
      { name: 'Agent Skills', icon: 'spark' },
      { name: 'Browser Automation', icon: 'browser' },
      { name: 'Tool Calling', icon: 'terminal' },
      { name: 'AutoHotkey / Desktop Scripting', icon: 'keyboard' },
    ],
  },
  {
    code: 'LAYER // 02',
    icon: 'backend',
    title: 'Backend & Data',
    subtitle: '日常主力服务端开发与关系型/缓存存储',
    items: [
      { name: 'Python (FastAPI / Async)', icon: 'python' },
      { name: 'Java (Spring Boot 3)', icon: 'java' },
      { name: 'Node.js', icon: 'node' },
      { name: 'PostgreSQL / MySQL / SQLite', icon: 'database' },
      { name: 'Docker', icon: 'docker' },
    ],
  },
  {
    code: 'LAYER // 03',
    icon: 'frontend',
    title: 'Frontend & Client',
    subtitle: '现代 Web 界面、三维交互与移动端应用',
    items: [
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Astro / React / Next.js / Vue 3', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'WebGL / Three.js', icon: 'cube' },
      { name: 'HarmonyOS Next (ArkTS) / RN', icon: 'mobile' },
    ],
  },
  {
    code: 'LAYER // 04',
    icon: 'vision',
    title: 'Vision & Hardware',
    subtitle: '计算机视觉实验与嵌入式 Linux 开发板',
    items: [
      { name: 'OpenCV', icon: 'eye' },
      { name: 'YOLO + ReID', icon: 'scan' },
      { name: 'ARM Linux / RV1126B', icon: 'chip' },
      { name: 'C / C++ / 51 MCU', icon: 'cpu' },
    ],
  },
];

export const MARQUEE_ITEMS: MarqueeTechItem[] = [
  { name: 'Model Context Protocol', tag: 'MCP', icon: 'mcp' },
  { name: 'TypeScript', tag: 'TS 5', icon: 'ts' },
  { name: 'Python', tag: 'FastAPI', icon: 'python' },
  { name: 'Astro', tag: 'v5 Static', icon: 'astro' },
  { name: 'React & Next.js', tag: 'Web UI', icon: 'react' },
  { name: 'Java Spring Boot', tag: 'Backend', icon: 'java' },
  { name: 'WebGL / Three.js', tag: '3D Vis', icon: 'cube' },
  { name: 'YOLO + Cross-ReID', tag: 'Vision', icon: 'scan' },
  { name: 'RV1126B Edge NPU', tag: 'ARM Linux', icon: 'chip' },
  { name: 'HarmonyOS Next', tag: 'ArkTS', icon: 'mobile' },
  { name: 'Vue 3 & Vite', tag: 'Frontend', icon: 'vue' },
  { name: 'Tailwind CSS', tag: 'Design', icon: 'tailwind' },
  { name: 'PostgreSQL & SQLite', tag: 'Storage', icon: 'database' },
  { name: 'Docker Compose', tag: 'Self-Host', icon: 'docker' },
  { name: 'Node.js Runtime', tag: 'Tooling', icon: 'node' },
  { name: 'AutoHotkey v2', tag: 'Keymap', icon: 'keyboard' },
];

export const NEBULA_NODES: NebulaNode[] = [
  {
    id: 'mcp',
    label: 'MCP Protocol',
    cluster: 'agent',
    role: 'CORE PROTOCOL',
    desc: '本地优先的人机协同桥接与工具调用协议层',
    url: 'https://github.com/gengu312/uu-bridge',
    weight: 1.35,
  },
  {
    id: 'uu-bridge',
    label: 'uu-bridge',
    cluster: 'agent',
    role: 'OPEN SOURCE',
    desc: '面向 UU 远程浏览器会话的本地 MCP 控制桥接器',
    url: 'https://github.com/gengu312/uu-bridge',
    weight: 1.25,
  },
  {
    id: 'uu-paste',
    label: 'uu-mac-paste',
    cluster: 'agent',
    role: 'DESKTOP UTIL',
    desc: 'AutoHotkey v2 编写的 Win 控 Mac 跨系统顺手粘贴脚本',
    url: 'https://github.com/gengu312/uu-mac-paste',
    weight: 1.0,
  },
  {
    id: 'cpa-quota',
    label: 'CPA Quota',
    cluster: 'agent',
    role: 'EXTENSION',
    desc: 'OpenChamber 接口配额水位查看与安全会话重置扩展',
    url: 'https://github.com/gengu312/openchamber-cpa-quota',
    weight: 1.1,
  },
  {
    id: 'openclaw',
    label: 'OpenClaw UI',
    cluster: 'agent',
    role: 'LOCAL ROUTER',
    desc: '本地模型配置可视化切换面板与运行状态看板',
    url: 'https://github.com/gengu312/openclaw-quickconfig',
    weight: 1.05,
  },
  {
    id: 'buy-skill',
    label: 'buy-research',
    cluster: 'agent',
    role: 'AGENT SKILL',
    desc: '核对真实规格与到手价对比的买前决策调研 Skill',
    url: 'https://github.com/gengu312/buy-research',
    weight: 1.1,
  },
  {
    id: 'wheel-radar',
    label: 'wheel-radar',
    cluster: 'agent',
    role: 'NEXT.JS + AI',
    desc: '避免重复造轮子的独立开发者与办公工具选型小站',
    url: 'https://github.com/gengu312/wheel-radar',
    weight: 1.1,
  },
  {
    id: 'cloud-3d',
    label: 'Knowledge 3D',
    cluster: 'vision',
    role: 'WEBGL LAB',
    desc: '三维知识资料点云漫游与问答引用关系溯源高亮演示',
    url: 'https://github.com/gengu312/knowledge-cloud-3d',
    weight: 1.35,
  },
  {
    id: 'vision-hud',
    label: 'Vision HUD',
    cluster: 'vision',
    role: 'GLASSES UI',
    desc: '第一视角智能眼镜抬头显示（HUD）准星与交互原型',
    url: 'https://github.com/gengu312/vision-hud',
    weight: 1.15,
  },
  {
    id: 'reid',
    label: 'Cross-Cam ReID',
    cluster: 'vision',
    role: 'YOLO + REID',
    desc: '双物理摄像头跨视角目标检测与特征重识别最小系统',
    url: 'https://github.com/gengu312/cross-cam-reid',
    weight: 1.25,
  },
  {
    id: 'rv1126b',
    label: 'RV1126B NPU',
    cluster: 'vision',
    role: 'EDGE LINUX',
    desc: '正点原子 RV1126B 嵌入式 Linux 交叉编译与板端推理实验',
    url: 'https://github.com/gengu312/rv1126b-edge-labs',
    weight: 1.2,
  },
  {
    id: 'mcu51',
    label: '51 Pulse Meter',
    cluster: 'vision',
    role: 'MCU & PCB',
    desc: '51 单片机脉搏心率计 C 源码、Proteus 仿真与 PCB 设计',
    url: 'https://github.com/gengu312/mcu51-pulse-meter',
    weight: 0.95,
  },
  {
    id: 'heart-stars',
    label: '心辰手记',
    cluster: 'fullstack',
    role: 'HARMONYOS NEXT',
    desc: '基于 ArkTS 原生开发的治愈系星轨情绪记录与自我探索应用',
    url: 'https://github.com/gengu312/heart-stars-journal',
    weight: 1.25,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    cluster: 'fullstack',
    role: 'LANGUAGE',
    desc: '前端交互、全栈服务与 Agent 扩展开发的主力类型语言',
    weight: 1.2,
  },
  {
    id: 'python',
    label: 'Python',
    cluster: 'fullstack',
    role: 'BACKEND & CV',
    desc: 'FastAPI 异步服务、自动化脚本与视觉模型实验主力语言',
    weight: 1.2,
  },
  {
    id: 'spring',
    label: 'Spring Boot',
    cluster: 'fullstack',
    role: 'JAVA BACKEND',
    desc: '稳健的业务服务端开发，支撑多商户抽奖与管理后台系统',
    url: 'https://github.com/gengu312/lottery-draw',
    weight: 1.05,
  },
  {
    id: 'astro',
    label: 'Astro 5',
    cluster: 'fullstack',
    role: 'STATIC ENGINE',
    desc: '驱动当前个人空间的零冗余静态架构与双模态视图引擎',
    url: 'https://github.com/gengu312/gengu312.github.io',
    weight: 1.05,
  },
  {
    id: 'pet-health',
    label: 'Pet & Health',
    cluster: 'fullstack',
    role: 'EVERYDAY APPS',
    desc: 'React Native 健康报告 OCR 与自托管家庭宠物照护记录',
    url: 'https://github.com/gengu312/shed-pet-care',
    weight: 1.0,
  },
];

export const NEBULA_LINKS: Array<[string, string]> = [
  ['mcp', 'uu-bridge'],
  ['uu-bridge', 'uu-paste'],
  ['mcp', 'cpa-quota'],
  ['mcp', 'buy-skill'],
  ['cpa-quota', 'openclaw'],
  ['buy-skill', 'wheel-radar'],
  ['wheel-radar', 'typescript'],
  ['cloud-3d', 'vision-hud'],
  ['cloud-3d', 'typescript'],
  ['vision-hud', 'reid'],
  ['reid', 'rv1126b'],
  ['reid', 'python'],
  ['rv1126b', 'mcu51'],
  ['heart-stars', 'pet-health'],
  ['heart-stars', 'typescript'],
  ['typescript', 'astro'],
  ['python', 'mcp'],
  ['python', 'spring'],
  ['astro', 'cloud-3d'],
  ['openclaw', 'typescript'],
];

export const FEATURED_WORKS: ProjectItem[] = [
  {
    id: 'uu-remote-suite',
    index: '01',
    title: 'UU-Bridge & UU-Mac-Paste',
    subtitle: '面向网易 UU 远程的 MCP 控制桥接与跨系统粘贴工具',
    badge: 'MCP · Cross-OS',
    category: 'agent-mcp',
    spanClass: 'lg:col-span-7',
    summary:
      '为了解决 Windows 与 macOS 混合办公时的远程操控痛点而写的一组本地工具：让 AI Agent 能在人机协同模式下操作 UU 远程浏览器会话，并顺手修好跨端快捷键粘贴。',
    notes: [
      'uu-bridge：纯本地运行的浏览器控制桥接与 MCP Server，支持随时接管与释放控制权',
      'uu-mac-paste：基于 AutoHotkey v2 的轻量按键重映射，解决 Win 控 Mac 时的粘贴别扭问题',
    ],
    stack: ['JavaScript', 'MCP Server', 'Browser Bridge', 'AutoHotkey v2'],
    repos: [
      { label: 'uu-bridge', url: 'https://github.com/gengu312/uu-bridge' },
      { label: 'uu-mac-paste', url: 'https://github.com/gengu312/uu-mac-paste' },
    ],
  },
  {
    id: 'agent-config-panels',
    index: '02',
    title: 'OpenChamber Quota & OpenClaw Tools',
    subtitle: '本地 Agent 配额扩展与模型配置切换面板',
    badge: 'Agent Tooling',
    category: 'agent-mcp',
    spanClass: 'lg:col-span-5',
    summary:
      '给日常使用的 OpenChamber 与 OpenClaw 写的配套辅助插件和轻量面板，用来直观查看接口配额水位、安全重置会话以及可视化切换本地模型配置。',
    notes: [
      'openchamber-cpa-quota：对接兼容配额接口并提供带保护确认的工作流重置扩展',
      'openclaw-quickconfig & dashboard：本地模型配置可视化切换面板与简洁状态页',
    ],
    stack: ['JavaScript', 'TypeScript', 'Agent Extension', 'Web UI'],
    repos: [
      { label: 'openchamber-cpa-quota', url: 'https://github.com/gengu312/openchamber-cpa-quota' },
      { label: 'openclaw-quickconfig', url: 'https://github.com/gengu312/openclaw-quickconfig' },
      { label: 'openclaw-status-dashboard', url: 'https://github.com/gengu312/openclaw-status-dashboard' },
    ],
  },
  {
    id: 'buy-research-wheel',
    index: '03',
    title: 'Buy-Research & Wheel-Radar',
    subtitle: '中文买前调研 Skill 与 AI 工具选型雷达',
    badge: 'Skill & Next.js',
    category: 'agent-mcp',
    spanClass: 'lg:col-span-4',
    summary:
      '把“买东西前查参数比价”和“找趁手工具前避免重复造轮子”两个高频决策场景做成结构化辅助工具。',
    notes: [
      'buy-research：核对真实规格、对比到手价，辅助判断现在买还是等等看',
      'wheel-radar：基于 Next.js + AI SDK 的独立开发者与办公工具选型小站',
    ],
    stack: ['Agent Skill', 'Next.js', 'TypeScript', 'AI SDK'],
    repos: [
      { label: 'buy-research', url: 'https://github.com/gengu312/buy-research' },
      { label: 'wheel-radar', url: 'https://github.com/gengu312/wheel-radar' },
    ],
  },
  {
    id: 'reid-rv1126b',
    index: '04',
    title: 'Cross-Cam ReID & RV1126B Labs',
    subtitle: '双摄跨区目标重识别与嵌入式板端实验台',
    badge: 'Vision & Edge',
    category: 'vision-3d',
    spanClass: 'lg:col-span-4',
    summary:
      '计算机视觉与嵌入式 Linux 动手实验记录：从双物理摄像头跨视角目标关联最小系统，到正点原子 RV1126B 开发板的板端脚本折腾。',
    notes: [
      'cross-cam-reid：基于 Python + YOLO + ReID 的双路摄像头跨区域目标匹配原型',
      'rv1126b-edge-labs：ATK-DLRV1126B 开发板环境配置、交叉编译与 NPU 实验记录',
    ],
    stack: ['Python', 'YOLO + ReID', 'C++', 'ARM Linux / RV1126B'],
    repos: [
      { label: 'cross-cam-reid', url: 'https://github.com/gengu312/cross-cam-reid' },
      { label: 'rv1126b-edge-labs', url: 'https://github.com/gengu312/rv1126b-edge-labs' },
    ],
  },
  {
    id: '3d-vision-demos',
    index: '05',
    title: 'Knowledge Cloud 3D & Vision HUD',
    subtitle: '三维知识资料点云与 AI 眼镜交互原型',
    badge: 'WebGL & UI Prototype',
    category: 'vision-3d',
    spanClass: 'lg:col-span-4',
    summary:
      '探索更直观的信息空间展示方式：把知识条目与问答引用关系放进 WebGL 三维点云，以及模拟第一视角智能眼镜 HUD 界面体验。',
    notes: [
      'knowledge-cloud-3d：React + WebGL 实现的三维知识节点漫游与问答溯源高亮演示',
      'vision-hud：轻量级智能眼镜抬头显示（HUD）视觉与交互概念验证',
    ],
    stack: ['React', 'TypeScript', 'WebGL', 'Interactive UI'],
    repos: [
      {
        label: 'knowledge-cloud-3d',
        url: 'https://github.com/gengu312/knowledge-cloud-3d',
        demoUrl: 'https://gengu312.github.io/knowledge-cloud-3d/',
      },
      {
        label: 'vision-hud',
        url: 'https://github.com/gengu312/vision-hud',
        demoUrl: 'https://gengu312.github.io/vision-hud/',
      },
    ],
  },
  {
    id: 'apps-everyday-craft',
    index: '06',
    title: 'HeartStars Journal & 日常实用小品',
    subtitle: '心辰手记（HarmonyOS Next）、生活记录工具与 IDE 插件',
    badge: 'Apps & DevTools',
    category: 'apps-tools',
    spanClass: 'lg:col-span-12',
    summary:
      '工作之外写给日常生活的原生应用与效率小工具：包括鸿蒙原生情绪手记 App、健康报告 OCR 与家庭宠物照护记录，以及 IDEA 中英文对照插件与在线工具箱。',
    notes: [
      'heart-stars-journal：基于 HarmonyOS Next 开发的治愈系情绪记录与自我探索应用「心辰手记」',
      'health-helper & shed-pet-care：React Native 健康指标 OCR 记录应用与自托管宠物照护/体重追踪工具',
      'idea-plugin-chencontrast & personal-tools-web：IntelliJ IDEA 中英文对照辅助插件与在线实用工具集',
    ],
    stack: ['HarmonyOS Next', 'React Native', 'TypeScript', 'IDEA Plugin'],
    repos: [
      { label: 'heart-stars-journal', url: 'https://github.com/gengu312/heart-stars-journal' },
      { label: 'health-helper', url: 'https://github.com/gengu312/health-helper' },
      { label: 'shed-pet-care', url: 'https://github.com/gengu312/shed-pet-care' },
      { label: 'idea-plugin-chencontrast', url: 'https://github.com/gengu312/idea-plugin-chencontrast' },
      {
        label: 'personal-tools-web',
        url: 'https://github.com/gengu312/personal-tools-web',
        demoUrl: 'https://gengu312.github.io/personal-tools-web/',
      },
    ],
  },
];

export interface ExperimentItem {
  label: string;
  desc: string;
  url: string;
  demoUrl?: string;
}

export const MORE_EXPERIMENTS: ExperimentItem[] = [
  {
    label: 'lottery-draw',
    desc: 'Spring Boot + Vue 多商户抽奖系统',
    url: 'https://github.com/gengu312/lottery-draw',
  },
  {
    label: 'doudian-merchant-web',
    desc: 'Vue 3 + TS 商户管理后台前端',
    url: 'https://github.com/gengu312/doudian-merchant-web',
    demoUrl: 'https://gengu312.github.io/doudian-merchant-web/',
  },
  {
    label: 'community-ai-class',
    desc: '少儿计算机与 AI 启蒙离线互动课件',
    url: 'https://github.com/gengu312/community-ai-class',
    demoUrl: 'https://gengu312.github.io/community-ai-class/',
  },
  {
    label: 'snake-game',
    desc: '原生 HTML/JS 网页版贪吃蛇小游戏',
    url: 'https://github.com/gengu312/snake-game',
    demoUrl: 'https://gengu312.github.io/snake-game/',
  },
  {
    label: 'win-desktop-tools',
    desc: 'C# Windows 屏幕旋转与桌面小工具',
    url: 'https://github.com/gengu312/win-desktop-tools',
  },
  {
    label: 'excel-tools',
    desc: 'Python Excel 空格检测与模板填充',
    url: 'https://github.com/gengu312/excel-tools',
  },
  {
    label: 'mcu51-pulse-meter',
    desc: '51 单片机脉搏心率计仿真与 PCB',
    url: 'https://github.com/gengu312/mcu51-pulse-meter',
  },
];

export const TERMINAL_PRESETS = [
  {
    cmd: 'whoami',
    label: '01 · 关于我',
    lines: [
      'NAME       GenGu (@gengu312)',
      'FOCUS      AI Agent Tooling · MCP Bridges · Full-Stack Web',
      'HOBBIES    Edge Vision · WebGL Experiments · Everyday Utilities',
      'GITHUB     https://github.com/gengu312',
      'CONTACT    gzh31266@gmail.com',
    ],
  },
  {
    cmd: 'ls ./projects --original',
    label: '02 · 近期折腾',
    lines: [
      'uu-bridge / uu-mac-paste    -> UU 远程 MCP 控制桥接与跨端粘贴',
      'openchamber-cpa-quota       -> Agent 配额查看与安全重置扩展',
      'cross-cam-reid / rv1126b    -> 双摄重识别原型与嵌入式开发板实验',
      'knowledge-cloud-3d          -> WebGL 三维知识点云可视化',
      'heart-stars-journal         -> HarmonyOS Next 治愈系心辰手记',
    ],
  },
  {
    cmd: 'gh stats --live',
    label: '03 · GitHub 脉搏',
    lines: [
      'SYNC       GitHub Build-Time Telemetry (@gengu312)',
      'TIP        输入 stats 查看实时贡献摘要，或输入 open <repo> 直达仓库',
    ],
  },
  {
    cmd: 'cat ./notes.txt',
    label: '04 · 造物习惯',
    lines: [
      '· 遇到顺手能修的小痛点，就写个脚本、插件或小服务解决它',
      '· 偏爱本地优先（Local-First）、结构简单、容易自托管的方案',
      '· 快捷键：⌘K 全局面板 · / 聚焦终端 · D 演示视图 · T 切换主题',
    ],
  },
] as const;
