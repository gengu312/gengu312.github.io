export interface RepoLink {
  label: string;
  url: string;
  demoUrl?: string;
}

export type PreviewVariant =
  | 'lifeos-stashzero'
  | 'agent-harness-skills'
  | 'video-director-skill'
  | 'macos-mlx-audio-craft'
  | 'uu-agent-infra'
  | 'reid-rv1126b'
  | '3d-vision-demos'
  | 'apps-everyday-craft';

export type ProjectCategory = 'agent-harness' | 'local-first' | 'fullstack-edge';

export interface ProjectItem {
  id: PreviewVariant;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  category: ProjectCategory;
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
  cluster: 'agent' | 'local' | 'edge';
  role: string;
  desc: string;
  url?: string;
  weight?: number;
}

export interface DeckSlideMeta {
  index: string;
  id: string;
  title: string;
}

export const PROFILE = {
  name: 'GenGu',
  handle: 'gengu312',
  avatar: '/avatar.jpg',
  location: 'Ningbo, China',
  locationLabel: '宁波 · Ningbo, China',
  tagline: 'AI Agent / Harness Engineer & Full-Stack Builder',
  headline: '把日常工作流里的摩擦，写成顺手的 Agent Harness 与本地优先工具。',
  bio: '常驻宁波，日常写 Python、TypeScript 与 Java。专注 AI Agent 编排、独立验收护栏与 Local-First 工具造物，也持续折腾 macOS 端侧多模态、全栈 Web 与嵌入式视觉实验。这里收录我在 GitHub 上公开的全部原创作品。',
  email: 'gzh31266@gmail.com',
  github: 'https://github.com/gengu312',
  x: 'https://x.com/gengu_312',
  xHandle: 'gengu_312',
  siteUrl: 'https://gengu312.github.io',
  statusText: 'AI AGENT HARNESS · LOCAL-FIRST BUILDER',
} as const;

export const DECK_SLIDES: DeckSlideMeta[] = [
  { index: '01', id: 'slide-intro', title: 'Hello · 关于 GenGu' },
  { index: '02', id: 'slide-focus', title: 'Focus · 工程主线' },
  { index: '03', id: 'slide-agent', title: 'Harness · Agent 工程' },
  { index: '04', id: 'slide-local', title: 'Local-First · 本地造物' },
  { index: '05', id: 'slide-edge', title: 'Edge · 全栈与端侧多模态' },
  { index: '06', id: 'slide-hi', title: 'Connect · 线下交流与互关' },
];

export const FOCUS_AREAS = [
  {
    code: '01 // AGENT & HARNESS',
    icon: 'agent',
    title: 'Agent 编排与独立验收',
    desc: '沉淀分级独立验收、实证优先反偏见护栏、离线录屏回放与 Remotion AI 视频制作 Skill。',
  },
  {
    code: '02 // LOCAL-FIRST OS',
    icon: 'terminal',
    title: '本地优先与个人上下文',
    desc: '用纯 Markdown、确定性 CLI 与原生 macOS 能力构建零锁定的知识工作流与桌面效率工具。',
  },
  {
    code: '03 // MCP & RUNTIME',
    icon: 'backend',
    title: '协议桥接与多模型治理',
    desc: '编写跨端远程控制 MCP 桥接器、多订阅配额观察插件与本地模型路由切换面板。',
  },
  {
    code: '04 // FULL-STACK & EDGE',
    icon: 'vision',
    title: '全栈应用与端侧多模态',
    desc: '覆盖本地 MLX 语音字幕、React/Astro/Spring Boot 全栈、双摄 ReID 与 RV1126B 板端实验。',
  },
] as const;

export const STACK_GROUPS: StackCategory[] = [
  {
    code: 'LAYER // 01',
    icon: 'agent',
    title: 'Agent & Harness',
    subtitle: '独立验收门禁、Skill 工程、MCP 桥接与视频流水线',
    items: [
      { name: 'Agent Skills & Evals', icon: 'spark' },
      { name: 'MCP (Model Context Protocol)', icon: 'mcp' },
      { name: 'Browser Fuzz & Workflow Replay', icon: 'browser' },
      { name: 'Remotion / FFmpeg Pipeline', icon: 'terminal' },
      { name: 'Local Model & Quota Routing', icon: 'keyboard' },
    ],
  },
  {
    code: 'LAYER // 02',
    icon: 'backend',
    title: 'Local-First & Backend',
    subtitle: '零锁定 Markdown 体系、确定性 CLI 与服务端开发',
    items: [
      { name: 'Python (CLI / FastAPI / Async)', icon: 'python' },
      { name: 'Plain Markdown / Obsidian / Notion', icon: 'database' },
      { name: 'Java (Spring Boot 3)', icon: 'java' },
      { name: 'Node.js & TypeScript Tooling', icon: 'node' },
      { name: 'PostgreSQL / SQLite / Docker', icon: 'docker' },
    ],
  },
  {
    code: 'LAYER // 03',
    icon: 'frontend',
    title: 'Frontend & Native Craft',
    subtitle: '现代 Web 界面、三维可视化与跨系统桌面/原生应用',
    items: [
      { name: 'TypeScript 5', icon: 'ts' },
      { name: 'Astro 5 / React / Next.js / Vue 3', icon: 'react' },
      { name: 'Tailwind CSS v4', icon: 'tailwind' },
      { name: 'WebGL / Three.js', icon: 'cube' },
      { name: 'HarmonyOS Next / C# / AHK v2', icon: 'mobile' },
    ],
  },
  {
    code: 'LAYER // 04',
    icon: 'vision',
    title: 'Multimodal & Edge',
    subtitle: '端侧语音识别、计算机视觉与嵌入式 Linux 开发板',
    items: [
      { name: 'macOS CoreAudio + MLX Qwen3-ASR', icon: 'cpu' },
      { name: 'OpenCV & YOLO + ReID', icon: 'scan' },
      { name: 'ARM Linux / RV1126B NPU', icon: 'chip' },
      { name: 'C / C++ / 51 MCU', icon: 'eye' },
    ],
  },
];

export const MARQUEE_ITEMS: MarqueeTechItem[] = [
  { name: 'Agent Harness', tag: 'L1-L3 Verify', icon: 'spark' },
  { name: 'Model Context Protocol', tag: 'MCP Bridge', icon: 'mcp' },
  { name: 'Local-First Markdown', tag: 'LifeOS', icon: 'terminal' },
  { name: 'macOS CoreAudio + MLX', tag: 'Qwen3-ASR', icon: 'cpu' },
  { name: 'Remotion & FFmpeg', tag: 'Video Skill', icon: 'browser' },
  { name: 'Python', tag: 'CLI / FastAPI', icon: 'python' },
  { name: 'TypeScript', tag: 'TS 5', icon: 'ts' },
  { name: 'Astro', tag: 'v5 Static', icon: 'astro' },
  { name: 'React & Next.js', tag: 'Web UI', icon: 'react' },
  { name: 'Java Spring Boot', tag: 'Backend', icon: 'java' },
  { name: 'WebGL / Three.js', tag: '3D Vis', icon: 'cube' },
  { name: 'YOLO + Cross-ReID', tag: 'Vision', icon: 'scan' },
  { name: 'RV1126B Edge NPU', tag: 'ARM Linux', icon: 'chip' },
  { name: 'HarmonyOS Next', tag: 'ArkTS', icon: 'mobile' },
  { name: 'Tailwind CSS', tag: 'v4 Design', icon: 'tailwind' },
  { name: 'SQLite & PostgreSQL', tag: 'Storage', icon: 'database' },
];

export const NEBULA_NODES: NebulaNode[] = [
  {
    id: 'l2-verifier',
    label: 'l2-verifier',
    cluster: 'agent',
    role: 'HARNESS SKILL',
    desc: '分级独立验收 Agent Skill：先机验后对抗、浏览器 Fuzz + 异构 Diff 审查与硬 2 轮熔断',
    url: 'https://github.com/gengu312/l2-verifier',
    weight: 1.4,
  },
  {
    id: 'video-director',
    label: 'video-director',
    cluster: 'agent',
    role: 'VIDEO SKILL',
    desc: '带本地自学习、分镜规划、渲染验收与可编辑 Remotion 样例的 AI 视频制作 Skill',
    url: 'https://github.com/gengu312/video-director',
    weight: 1.32,
  },
  {
    id: 'uu-bridge',
    label: 'uu-bridge',
    cluster: 'agent',
    role: 'MCP BRIDGE',
    desc: '面向 UU 远程浏览器会话的本地 MCP 远控桥接器与人机协同服务',
    url: 'https://github.com/gengu312/uu-bridge',
    weight: 1.3,
  },
  {
    id: 'poteto-delusional',
    label: 'poteto-delusional',
    cluster: 'agent',
    role: 'GUARDRAIL SKILL',
    desc: '高杠杆工程诊断与实证优先反偏见护栏 Agent Skill',
    url: 'https://github.com/gengu312/poteto-delusional',
    weight: 1.1,
  },
  {
    id: 'workflow-replay',
    label: 'workflow-replay',
    cluster: 'agent',
    role: 'REPLAY SKILLS',
    desc: '离线回看操作录屏、生成回归用例与可追溯会议决策图的双中文 Agent Skills',
    url: 'https://github.com/gengu312/workflow-replay-skills',
    weight: 1.08,
  },
  {
    id: 'magpie-agy',
    label: 'magpie-agy-usage',
    cluster: 'agent',
    role: 'QUOTA PLUGIN',
    desc: '基于官方 agy usage --json 的轻量只读 Magpie 额度侧边栏插件',
    url: 'https://github.com/gengu312/magpie-agy-usage',
    weight: 1.05,
  },
  {
    id: 'openclaw',
    label: 'OpenClaw & CPA',
    cluster: 'agent',
    role: 'LOCAL ROUTER',
    desc: '本地模型链可视化切换面板与 OpenChamber 配额安全重置扩展',
    url: 'https://github.com/gengu312/openclaw-quickconfig',
    weight: 1.05,
  },
  {
    id: 'buy-research',
    label: 'buy-research',
    cluster: 'agent',
    role: 'DECISION SKILL',
    desc: '核对真实规格与到手价对比的中文买前调研 Agent Skill',
    url: 'https://github.com/gengu312/buy-research',
    weight: 1.05,
  },
  {
    id: 'lifeos-starter',
    label: 'lifeos-starter',
    cluster: 'local',
    role: 'CONTEXT OS',
    desc: '纯 Markdown 零锁定个人上下文操作系统（Telos + LLM Wiki + Exocortex + Bootstrap Skill）',
    url: 'https://github.com/gengu312/lifeos-starter',
    weight: 1.4,
  },
  {
    id: 'stashzero',
    label: 'stashzero',
    cluster: 'local',
    role: 'INBOX ZERO CLI',
    desc: '跨平台收藏夹 Inbox Zero 本地优先 CLI 与 AI Agent Skill，支持 Obsidian / Markdown / Notion',
    url: 'https://github.com/gengu312/stashzero',
    weight: 1.32,
  },
  {
    id: 'live-caption',
    label: 'deepseek-caption',
    cluster: 'local',
    role: 'MACOS MLX ASR',
    desc: 'CoreAudio Process Tap + 本地 MLX Qwen3-ASR + DeepSeek 实时双语字幕与防录屏隐身模式',
    url: 'https://github.com/gengu312/deepseek-live-caption',
    weight: 1.35,
  },
  {
    id: 'mousechord',
    label: 'MouseChord',
    cluster: 'local',
    role: 'MACOS MENUBAR',
    desc: '轻量 macOS 菜单栏工具：中键双模式语音快捷键与按应用配置的侧键导航',
    url: 'https://github.com/gengu312/MouseChord',
    weight: 1.12,
  },
  {
    id: 'wheel-radar',
    label: 'wheel-radar',
    cluster: 'local',
    role: 'NEXT.JS + AI',
    desc: '避免重复造轮子的开发与办公 AI 工具选型雷达',
    url: 'https://github.com/gengu312/wheel-radar',
    weight: 1.0,
  },
  {
    id: 'astro',
    label: 'Astro 5 Site',
    cluster: 'local',
    role: 'STATIC ENGINE',
    desc: '驱动当前个人空间的零冗余静态架构与双模态视图引擎',
    url: 'https://github.com/gengu312/gengu312.github.io',
    weight: 1.0,
  },
  {
    id: 'reid',
    label: 'Cross-Cam ReID',
    cluster: 'edge',
    role: 'YOLO + REID',
    desc: '双物理摄像头跨视角目标检测与特征重识别最小可行系统',
    url: 'https://github.com/gengu312/cross-cam-reid',
    weight: 1.25,
  },
  {
    id: 'rv1126b',
    label: 'RV1126B NPU',
    cluster: 'edge',
    role: 'EDGE LINUX',
    desc: '正点原子 RV1126B 嵌入式 Linux 交叉编译与板端 NPU 推理实验台',
    url: 'https://github.com/gengu312/rv1126b-edge-labs',
    weight: 1.2,
  },
  {
    id: 'cloud-3d',
    label: 'Knowledge 3D',
    cluster: 'edge',
    role: 'WEBGL LAB',
    desc: '三维知识资料点云漫游与问答引用关系溯源高亮演示',
    url: 'https://github.com/gengu312/knowledge-cloud-3d',
    weight: 1.22,
  },
  {
    id: 'vision-hud',
    label: 'Vision HUD',
    cluster: 'edge',
    role: 'GLASSES UI',
    desc: '第一视角智能眼镜抬头显示（HUD）视觉浮层与交互原型',
    url: 'https://github.com/gengu312/vision-hud',
    weight: 1.1,
  },
  {
    id: 'heart-stars',
    label: '心辰手记',
    cluster: 'edge',
    role: 'HARMONYOS NEXT',
    desc: '基于 ArkTS 原生开发的治愈系星轨情绪记录与自我探索应用',
    url: 'https://github.com/gengu312/heart-stars-journal',
    weight: 1.15,
  },
  {
    id: 'python-ts',
    label: 'Python & TS',
    cluster: 'edge',
    role: 'CORE STACK',
    desc: '贯穿 Agent CLI、异步服务端、Web 交互与端侧实验的主力语言栈',
    weight: 1.15,
  },
];

export const NEBULA_LINKS: Array<[string, string]> = [
  ['l2-verifier', 'poteto-delusional'],
  ['l2-verifier', 'workflow-replay'],
  ['l2-verifier', 'video-director'],
  ['uu-bridge', 'magpie-agy'],
  ['uu-bridge', 'openclaw'],
  ['uu-bridge', 'l2-verifier'],
  ['buy-research', 'wheel-radar'],
  ['buy-research', 'l2-verifier'],
  ['lifeos-starter', 'stashzero'],
  ['lifeos-starter', 'l2-verifier'],
  ['lifeos-starter', 'cloud-3d'],
  ['stashzero', 'python-ts'],
  ['live-caption', 'mousechord'],
  ['live-caption', 'python-ts'],
  ['live-caption', 'lifeos-starter'],
  ['video-director', 'astro'],
  ['wheel-radar', 'astro'],
  ['cloud-3d', 'vision-hud'],
  ['vision-hud', 'reid'],
  ['reid', 'rv1126b'],
  ['reid', 'python-ts'],
  ['heart-stars', 'astro'],
  ['openclaw', 'magpie-agy'],
  ['workflow-replay', 'video-director'],
];

export const FEATURED_WORKS: ProjectItem[] = [
  {
    id: 'lifeos-stashzero',
    index: '01',
    title: 'LifeOS Starter & StashZero',
    subtitle: '纯 Markdown 个人上下文操作系统与跨平台收藏夹 Inbox Zero',
    badge: 'Local-First · Context OS',
    category: 'local-first',
    spanClass: 'lg:col-span-7',
    summary:
      '面向 AI Agent 时代的本地优先知识底座：用零锁定的纯文本目录承接长期目标与 LLM Wiki，并配一套确定性 CLI 把散落各平台的收藏夹安全收口到 Obsidian / Markdown / Notion。',
    notes: [
      'lifeos-starter：纯 Markdown 个人上下文 OS，融合 Telos、Karpathy LLM Wiki、Exocortex 与 Bootstrap Skill',
      'stashzero：跨平台收藏夹 Inbox Zero 确定性 CLI 与 AI Agent Skill，支持多模态入库、备注留存与硬核校验门禁',
    ],
    stack: ['Plain Markdown', 'Python CLI', 'Agent Skill', 'Obsidian / Notion'],
    repos: [
      { label: 'lifeos-starter', url: 'https://github.com/gengu312/lifeos-starter' },
      { label: 'stashzero', url: 'https://github.com/gengu312/stashzero' },
    ],
  },
  {
    id: 'agent-harness-skills',
    index: '02',
    title: 'L2-Verifier & Harness 技能集',
    subtitle: '分级独立验收、实证工程护栏与离线录屏工作流回放',
    badge: 'Harness · Verification',
    category: 'agent-harness',
    spanClass: 'lg:col-span-5',
    summary:
      '把高频 Coding Agent 协作里最容易返工的验收、诊断与复盘沉淀成可复用技能：先机验后对抗、反奖励黑客，并能离线回看录屏生成回归用例与可追溯会议决策图。',
    notes: [
      'l2-verifier：L1/L2/L3 分级独立验收，覆盖浏览器 Fuzz 与高危异构 Diff 审查，仅 P0/P1 阻断并设硬 2 轮熔断',
      'poteto-delusional & workflow-replay-skills：反偏见升维工程护栏，以及离线操作录屏回放与会议决策图生成',
    ],
    stack: ['Agent Harness', 'Browser Fuzz', 'Diff Review', 'Offline Replay'],
    repos: [
      { label: 'l2-verifier', url: 'https://github.com/gengu312/l2-verifier' },
      { label: 'poteto-delusional', url: 'https://github.com/gengu312/poteto-delusional' },
      { label: 'workflow-replay-skills', url: 'https://github.com/gengu312/workflow-replay-skills' },
    ],
  },
  {
    id: 'video-director-skill',
    index: '03',
    title: 'Video-Director',
    subtitle: '带本地自学习与 Remotion 渲染验收的 AI 视频制作 Skill',
    badge: 'Agent Skill · Remotion',
    category: 'agent-harness',
    spanClass: 'lg:col-span-5',
    summary:
      '从分镜规划、可编辑 Remotion 样例到渲染帧质检的完整视频制作 Agent Skill，把每次调整沉淀的镜头节奏与验收经验持续留在本机。',
    notes: [
      '端到端覆盖分镜设计、FFmpeg / Remotion 渲染输出与自动化渲染验收门禁',
      '本地自学习机制：项目经验与复盘规则留在本机迭代，不依赖云端黑盒流水线',
    ],
    stack: ['Python', 'Remotion', 'FFmpeg', 'Local Learning'],
    repos: [{ label: 'video-director', url: 'https://github.com/gengu312/video-director' }],
  },
  {
    id: 'macos-mlx-audio-craft',
    index: '04',
    title: 'DeepSeek Live Caption & MouseChord',
    subtitle: 'macOS 原生 MLX 实时双语会议字幕与菜单栏语音快捷键',
    badge: 'macOS Native · MLX ASR',
    category: 'local-first',
    spanClass: 'lg:col-span-7',
    summary:
      '深入 macOS 系统音频与输入层写的两件高频桌面造物：离线端侧语音识别 + 流式双语字幕与 Markdown 纪要（支持共享屏幕防录屏隐身），搭配专为语音交互定制的鼠标和弦工具。',
    notes: [
      'deepseek-live-caption：CoreAudio Process Tap 捕获系统音频 + 本地 MLX Qwen3-ASR + DeepSeek API，内置防录屏隐身模式',
      'MouseChord：轻量 macOS 菜单栏工具，支持中键双模式语音快捷键与按应用独立配置的侧键导航',
    ],
    stack: ['CoreAudio Tap', 'MLX Qwen3-ASR', 'DeepSeek API', 'macOS Menu Bar'],
    repos: [
      { label: 'deepseek-live-caption', url: 'https://github.com/gengu312/deepseek-live-caption' },
      { label: 'MouseChord', url: 'https://github.com/gengu312/MouseChord' },
    ],
  },
  {
    id: 'uu-agent-infra',
    index: '05',
    title: 'UU-Bridge & Agent 运行时工具链',
    subtitle: '本地 MCP 远控桥接、多订阅配额插件与模型切换面板',
    badge: 'MCP · Runtime Ops',
    category: 'agent-harness',
    spanClass: 'lg:col-span-4',
    summary:
      '围绕多 Agent 日常运行环境补齐基础设施：让人机协同远程操控随时接管释放，并把 Antigravity、OpenClaw 与 OpenChamber 的配额水位与路由面板收在一处。',
    notes: [
      'uu-bridge：纯本地 UU 远程浏览器控制桥接与 MCP Server，支持随时接管与释放控制权',
      'magpie-agy-usage & openclaw / openchamber：官方 agy 只读额度插件、模型链切换与带保护会话重置扩展',
    ],
    stack: ['MCP Server', 'JavaScript', 'Magpie Plugin', 'Local Router'],
    repos: [
      { label: 'uu-bridge', url: 'https://github.com/gengu312/uu-bridge' },
      { label: 'magpie-agy-usage', url: 'https://github.com/gengu312/magpie-agy-usage' },
      { label: 'openclaw-quickconfig', url: 'https://github.com/gengu312/openclaw-quickconfig' },
      { label: 'openchamber-cpa-quota', url: 'https://github.com/gengu312/openchamber-cpa-quota' },
    ],
  },
  {
    id: 'reid-rv1126b',
    index: '06',
    title: 'Cross-Cam ReID & RV1126B Labs',
    subtitle: '双摄跨区目标重识别与嵌入式板端 NPU 实验台',
    badge: 'Vision · Edge NPU',
    category: 'fullstack-edge',
    spanClass: 'lg:col-span-4',
    summary:
      '计算机视觉与嵌入式 Linux 动手实验记录：从双物理摄像头跨视角目标关联最小系统，到正点原子 RV1126B 开发板的交叉编译与板端 NPU 推理验证。',
    notes: [
      'cross-cam-reid：基于 Python + YOLO + ReID 的双路摄像头跨区域目标匹配原型',
      'rv1126b-edge-labs：ATK-DLRV1126B 开发板环境配置、交叉编译与板端推理实验台',
    ],
    stack: ['Python', 'YOLO + ReID', 'C++', 'ARM Linux / RV1126B'],
    repos: [
      { label: 'cross-cam-reid', url: 'https://github.com/gengu312/cross-cam-reid' },
      { label: 'rv1126b-edge-labs', url: 'https://github.com/gengu312/rv1126b-edge-labs' },
    ],
  },
  {
    id: '3d-vision-demos',
    index: '07',
    title: 'Knowledge Cloud 3D & Vision HUD',
    subtitle: '三维知识资料点云与智能眼镜第一视角交互原型',
    badge: 'WebGL · UI Prototype',
    category: 'fullstack-edge',
    spanClass: 'lg:col-span-4',
    summary:
      '探索更直观的信息空间表达：把知识条目与问答引用关系放进 WebGL 三维点云漫游，以及模拟第一视角 AI 智能眼镜抬头显示（HUD）视觉浮层体验。',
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
    index: '08',
    title: 'Buy-Research、Wheel-Radar & 跨端效率造物',
    subtitle: '买前决策 Skill、AI 工具选型雷达与 HarmonyOS Next / 全栈日常小品',
    badge: 'Skills · Full-Stack · Craft',
    category: 'fullstack-edge',
    spanClass: 'lg:col-span-12',
    summary:
      '从高频消费决策、开发者选型到日常跨端小应用：包含中文买前调研 Skill、Next.js AI 工具选型雷达、鸿蒙原生治愈系情绪手记「心辰手记」、自托管宠物照护以及跨系统粘贴重映射工具。',
    notes: [
      'buy-research & wheel-radar：核对规格与到手价比价的买前调研 Skill，以及 Next.js + AI SDK 工具选型雷达',
      'heart-stars-journal & shed-pet-care：HarmonyOS Next 原生「心辰手记」App 与自托管家庭宠物照护/体重记录',
      'uu-mac-paste：AutoHotkey v2 编写的 Win 控 Mac 跨端粘贴映射，补齐混合办公顺手体验',
    ],
    stack: ['Agent Skill', 'Next.js', 'HarmonyOS Next', 'SQLite', 'AutoHotkey v2'],
    repos: [
      { label: 'buy-research', url: 'https://github.com/gengu312/buy-research' },
      { label: 'wheel-radar', url: 'https://github.com/gengu312/wheel-radar' },
      { label: 'heart-stars-journal', url: 'https://github.com/gengu312/heart-stars-journal' },
      { label: 'shed-pet-care', url: 'https://github.com/gengu312/shed-pet-care' },
      { label: 'uu-mac-paste', url: 'https://github.com/gengu312/uu-mac-paste' },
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
    label: 'openclaw-status-dashboard',
    desc: 'OpenClaw 网关与 macOS 局域网状态看板',
    url: 'https://github.com/gengu312/openclaw-status-dashboard',
  },
  {
    label: 'health-helper',
    desc: 'React Native 离线健康记录与报告 OCR',
    url: 'https://github.com/gengu312/health-helper',
  },
  {
    label: 'idea-plugin-chencontrast',
    desc: 'IntelliJ IDEA 中英文对照辅助插件',
    url: 'https://github.com/gengu312/idea-plugin-chencontrast',
  },
  {
    label: 'personal-tools-web',
    desc: 'React + TS + Vite 个人在线实用工具箱',
    url: 'https://github.com/gengu312/personal-tools-web',
  },
  {
    label: 'community-ai-class',
    desc: '少儿计算机与 AI 启蒙离线互动课件',
    url: 'https://github.com/gengu312/community-ai-class',
    demoUrl: 'https://gengu312.github.io/community-ai-class/',
  },
  {
    label: 'lottery-draw',
    desc: 'Spring Boot + Vue 多商户抽奖系统',
    url: 'https://github.com/gengu312/lottery-draw',
  },
  {
    label: 'doudian-merchant-web',
    desc: 'Vue 3 + TS 商户管理后台前端',
    url: 'https://github.com/gengu312/doudian-merchant-web',
  },
  {
    label: 'mcu51-pulse-meter',
    desc: '51 单片机脉搏心率计仿真与 PCB',
    url: 'https://github.com/gengu312/mcu51-pulse-meter',
  },
  {
    label: 'win-desktop-tools',
    desc: 'C# Windows 屏幕旋转与桌面小工具',
    url: 'https://github.com/gengu312/win-desktop-tools',
  },
  {
    label: 'excel-tools',
    desc: 'Python Excel 查重与模板填充工具',
    url: 'https://github.com/gengu312/excel-tools',
  },
];

export const TERMINAL_PRESETS = [
  {
    cmd: 'whoami',
    label: '01 · 关于我',
    lines: [
      'NAME       GenGu (@gengu312) · Ningbo, China',
      'ROLE       AI Agent / Harness Engineer & Full-Stack Builder',
      'PILLARS    Agent Harness · Local-First Craft · Multimodal Edge',
      'SOCIAL     github.com/gengu312 · x.com/gengu_312',
      'EMAIL      gzh31266@gmail.com',
    ],
  },
  {
    cmd: 'ls ./projects --featured',
    label: '02 · 最新造物',
    lines: [
      'lifeos-starter / stashzero  -> 纯 Markdown 个人上下文 OS 与收藏夹 Inbox Zero',
      'l2-verifier / poteto        -> 分级独立验收与反偏见工程护栏 Agent Skills',
      'deepseek-live-caption       -> macOS MLX Qwen3-ASR 实时双语字幕 (防录屏隐身)',
      'video-director              -> 本地自学习分镜规划与 Remotion 渲染验收 Skill',
      'uu-bridge / magpie-agy      -> 本地 MCP 远控桥接与多订阅额度侧边栏插件',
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
    cmd: 'cat ./principles.txt',
    label: '04 · 工程原则',
    lines: [
      '· 先机验、后对抗：把重复踩坑固化成 CLI、类型门禁与独立验收 Skill',
      '· 本地优先（Local-First）：纯文本、确定性工具与端侧推理，拒绝黑盒锁定',
      '· 快捷键：⌘K 全局面板 · / 聚焦终端 · D 演示视图 · T 切换主题',
    ],
  },
] as const;
