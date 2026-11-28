export interface RepoLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  category: 'agent-infra' | 'mcp-ecosystem' | 'vision-native';
  categoryLabel: string;
  spanClass: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  pipeline: string[];
  stack: string[];
  repos: RepoLink[];
  privateNote?: string;
}

export interface StackCategory {
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  org: string;
  role: string;
  detail: string;
  kind: 'work' | 'edu';
  tag: string;
}

export const PROFILE = {
  name: '郭子恒',
  alias: 'Gengu',
  handle: 'gengu312',
  role: 'AI Agent 开发工程师 · Agent 后端与全栈工程师',
  roleEn: 'AI AGENT ENGINEER // INFRA, RAG & FULL-STACK SYSTEMS',
  bio: '以 Python / FastAPI 为主构建可控 AI Agent、混合检索 RAG 与多模型路由网关；深耕 Provider 适配、MCP 工具生态、检索评测与跨端自动化，兼具 Java / Spring Boot 全栈与嵌入式视觉实战经验。',
  location: '浙江·宁波',
  coordinates: '29.8683° N, 121.5440° E',
  email: 'gengu312@163.com',
  github: 'https://github.com/gengu312',
  siteUrl: 'https://gengu312.github.io',
  statusText: 'SYSTEM READY · CONTROLLABLE AGENT ARCHITECTURE',
} as const;

export const KEY_METRICS = [
  {
    id: 'rag-hit',
    value: '90%',
    numericValue: 90,
    suffix: '%',
    subValue: 'MRR@5 0.77',
    label: 'Hybrid RAG Hit@5',
    context: 'BM25 + Vector · RRF + Rerank 离线评测',
  },
  {
    id: 'p95-latency',
    value: '1.1s',
    numericValue: 1.1,
    decimals: 1,
    suffix: 's',
    subValue: '100 并发压测',
    label: 'End-to-End P95 延迟',
    context: 'Async FastAPI + LangGraph 受控闭环',
  },
  {
    id: 'self-heal',
    value: '29/30',
    numericValue: 29,
    suffix: '/30',
    subValue: '16+ 模型网关',
    label: '故障注入自愈轮次',
    context: 'Multi-Provider 路由降级与配额调度',
  },
  {
    id: 'mcp-ops',
    value: '40+',
    numericValue: 40,
    suffix: '+',
    subValue: 'Win ↔ macOS',
    label: 'MCP & Skill 原子操作',
    context: '跨端远程控制桥接与知识情报工具链',
  },
] as const;

export const STACK_GROUPS: StackCategory[] = [
  {
    code: 'SYS // 01',
    title: 'Agent & LLM Infra',
    subtitle: '可控状态图编排、协议连接与多源网关治理',
    items: [
      'LangGraph / StateGraph',
      'MCP (Model Context Protocol)',
      'Tool Calling',
      'Multi-Provider Routing',
      'Context & Memory',
      'Policy/Evidence Gate',
    ],
  },
  {
    code: 'RET // 02',
    title: 'RAG & Evaluation',
    subtitle: '混合召回重排闭环与可量化离线基准评测',
    items: [
      'Hybrid Search (BM25 + Vector)',
      'RRF',
      'Query Rewrite',
      'Rerank',
      'Meilisearch',
      'Offline Eval',
    ],
  },
  {
    code: 'ENG // 03',
    title: 'Backend & Full-Stack',
    subtitle: '高并发异步服务、企业级全栈架构与桌面容器',
    items: [
      'Python (FastAPI / Async / SSE)',
      'Java 17/21 (Spring Boot 3 / MyBatis-Plus)',
      'TypeScript',
      'Astro / React / Next.js / Vue 3 / Electron',
      'PostgreSQL / MySQL / Redis / Docker',
    ],
  },
  {
    code: 'EDG // 04',
    title: 'Vision & Edge',
    subtitle: '多摄跨区重识别、边缘 NPU 板端与鸿蒙原生',
    items: [
      'OpenCV',
      'YOLO + ReID',
      'ARM Linux / RV1126B NPU',
      'HarmonyOS Next (ArkTS)',
    ],
  },
];

export const FEATURED_WORKS: ProjectItem[] = [
  {
    id: 'deeplocals',
    index: '01',
    title: 'DeepLocals',
    subtitle: '本地知识库与可控 AI Agent 平台',
    badge: '核心开发者 · Flagship',
    category: 'agent-infra',
    categoryLabel: 'Agent & RAG',
    spanClass: 'lg:col-span-7',
    summary:
      '构建从多格式文档解析、混合检索（RRF + Rerank，Hit@5 达 90%、MRR@5 达 0.77）到受控工具调度的完整闭环；100 并发压测下 P95 降至 1.1s。',
    highlights: [
      '基于 LangGraph StateGraph 编排 Policy / Evidence Gate，阻断无依据幻觉工具调用',
      'Meilisearch BM25 + 稠密向量双路召回，融合 RRF 与 Cross-Encoder Rerank，Hit@5 达 90%',
      'FastAPI 异步流式 SSE + 连接池与缓存管线调优，100 并发压测 P95 稳定在 1.1s',
    ],
    metrics: [
      { label: 'Hit@5', value: '90%' },
      { label: 'MRR@5', value: '0.77' },
      { label: '100c P95', value: '1.1s' },
    ],
    pipeline: ['Doc Parse', 'BM25 + Vector', 'RRF + Rerank', 'Evidence Gate', 'Controlled Tools'],
    stack: ['Python', 'FastAPI', 'LangGraph', 'Meilisearch', 'Next.js', 'Electron'],
    repos: [],
    privateNote: '核心研发架构项目 · 离线评测与高并发压测验证',
  },
  {
    id: 'magpie-myclaw',
    index: '02',
    title: 'Magpie & MyClaw',
    subtitle: '多 Coding Agent 统一模型路由与桌面网关',
    badge: 'Open Source · Gateway',
    category: 'agent-infra',
    categoryLabel: 'Model Router',
    spanClass: 'lg:col-span-5',
    summary:
      '统一适配 16+ 模型 Provider 与 OAuth/API 网关治理，菜单栏实时调度 Codex / Claude Code 模型与配额，30 轮故障注入自愈 29 轮。',
    highlights: [
      '统一封装 16+ 模型供应商协议差异、OAuth 令牌续期与多账户配额水位治理',
      '桌面菜单栏实时观测并一键热切换 Codex / Claude Code 路由策略与模型档位',
      '内置熔断探活与多级 Fallback 链路，30 轮异常/限流故障注入实现 29 轮无感自愈',
    ],
    metrics: [
      { label: 'Providers', value: '16+' },
      { label: '故障自愈', value: '29/30' },
      { label: '调度终端', value: 'Codex / Claude' },
    ],
    pipeline: ['Coding CLI', 'Magpie Router', 'Quota Pool', 'Auto Failover', '16+ Providers'],
    stack: ['Multi-Provider Routing', 'OAuth / API Gateway', 'Quota Telemetry', 'Desktop Menu Bar'],
    repos: [
      { label: 'magpie', url: 'https://github.com/gengu312/magpie' },
      { label: 'openchamber-cpa-quota', url: 'https://github.com/gengu312/openchamber-cpa-quota' },
    ],
  },
  {
    id: 'uu-bridge',
    index: '03',
    title: 'UU-Bridge & UU-Mac-Paste',
    subtitle: '人机协同远程控制 MCP 桥接器',
    badge: 'MCP Server · Cross-OS',
    category: 'mcp-ecosystem',
    categoryLabel: 'MCP & Bridge',
    spanClass: 'lg:col-span-4',
    summary:
      '面向网易 UU 远程的本地浏览器控制桥接与 MCP Server，打通 Windows ↔ macOS 跨端 AI Agent 协同工作流。',
    highlights: [
      '把远程桌面画面感知、键鼠动作与剪贴板同步抽象为标准 MCP 工具原语',
      '支持人机控制权平滑交接（Human-in-the-Loop）与跨系统剪贴板无缝直贴',
    ],
    metrics: [
      { label: '跨端链路', value: 'Win ↔ macOS' },
      { label: '协议标准', value: 'MCP' },
    ],
    pipeline: ['Agent Host', 'MCP Tool Call', 'UU Browser Bridge', 'Remote OS'],
    stack: ['MCP', 'TypeScript', 'Browser Automation', 'macOS / Windows'],
    repos: [
      { label: 'uu-bridge', url: 'https://github.com/gengu312/uu-bridge' },
      { label: 'uu-mac-paste', url: 'https://github.com/gengu312/uu-mac-paste' },
    ],
  },
  {
    id: 'weread-wechat',
    index: '04',
    title: 'WeRead-Omni & WeChat Intelligence',
    subtitle: '知识与情报 Agent 生态',
    badge: 'Agent Skill · Local-First',
    category: 'mcp-ecosystem',
    categoryLabel: 'Knowledge & Signal',
    spanClass: 'lg:col-span-4',
    summary:
      '覆盖 40 项操作的微信读书 Agent Skill + TypeScript SDK/CLI，以及本地优先的群聊信号趋势看板。',
    highlights: [
      '书架检索、划线笔记聚合与阅读洞察全量封装为 40 项可组合 CLI / Agent Skill 操作',
      '本地优先（Local-First）群聊高价值技术信号提取、去噪聚类与趋势雷达看板',
    ],
    metrics: [
      { label: 'WeRead 操作', value: '40 项' },
      { label: '数据隐私', value: 'Local-First' },
    ],
    pipeline: ['Books & Chats', 'TS SDK / CLI', 'Local Index', 'Signal Radar'],
    stack: ['TypeScript', 'Agent Skill', 'CLI / SDK', 'Signal Analytics'],
    repos: [
      { label: 'weread-omni', url: 'https://github.com/gengu312/weread-omni' },
      { label: 'wechat-intelligence-hub', url: 'https://github.com/gengu312/wechat-intelligence-hub' },
      { label: 'wechat-radar', url: 'https://github.com/gengu312/wechat-radar' },
    ],
  },
  {
    id: 'reid-rv1126b',
    index: '05',
    title: 'Cross-Cam ReID & RV1126B',
    subtitle: '多摄视觉重识别与边缘 NPU 实验台',
    badge: 'Edge Vision · NPU',
    category: 'vision-native',
    categoryLabel: 'Vision & Edge',
    spanClass: 'lg:col-span-4',
    summary:
      '双物理摄像头跨区域目标重识别 MVP 与正点原子 ARM Linux / NPU 板端软硬实验。',
    highlights: [
      '基于 OpenCV + YOLO 检测与外观特征度量的双路物理相机跨视角目标关联追踪',
      '正点原子 RV1126B 板端交叉编译、ARM Linux 视频流采集与 NPU 算子部署验证',
    ],
    metrics: [
      { label: '多摄追踪', value: 'Dual-Cam' },
      { label: '边缘芯片', value: 'RV1126B NPU' },
    ],
    pipeline: ['Dual Cams', 'YOLO Detect', 'ReID Match', 'RV1126B NPU'],
    stack: ['OpenCV', 'YOLO + ReID', 'ARM Linux', 'RV1126B NPU'],
    repos: [
      { label: 'cross-cam-reid', url: 'https://github.com/gengu312/cross-cam-reid' },
      { label: 'rv1126b', url: 'https://github.com/gengu312/rv1126b' },
    ],
  },
  {
    id: 'heartstars-craft',
    index: '06',
    title: 'HeartStars Journal & 极客小品',
    subtitle: '鸿蒙原生应用、调研 Skill 与 IDE 插件矩阵',
    badge: 'HarmonyOS · DevTools',
    category: 'vision-native',
    categoryLabel: 'Native & Craft',
    spanClass: 'lg:col-span-12',
    summary:
      'HarmonyOS Next 原生治愈系应用「心辰手记」、中文买前调研 Agent Skill 与 JetBrains IDEA 插件。',
    highlights: [
      'HeartStars Journal（心辰手记）：基于 ArkTS 打造的纯血鸿蒙 HarmonyOS Next 原生记录体验',
      'Buy-Research & ChenContrast：多源真实评测交叉核验买前调研 Skill + JetBrains IDEA 研发效率插件',
    ],
    metrics: [
      { label: '原生终端', value: 'HarmonyOS Next' },
      { label: '效率生态', value: 'Skill + IDEA Plugin' },
    ],
    pipeline: ['ArkTS Native App', 'Cross-Source Buy Research', 'JetBrains IDE Plugin'],
    stack: ['HarmonyOS Next (ArkTS)', 'Agent Skill', 'Java / Kotlin IDEA SDK'],
    repos: [
      { label: 'heart-stars-journal', url: 'https://github.com/gengu312/heart-stars-journal' },
      { label: 'buy-research', url: 'https://github.com/gengu312/buy-research' },
      { label: 'idea-plugin-chencontrast', url: 'https://github.com/gengu312/idea-plugin-chencontrast' },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2026.06 – 2026.09',
    org: '浙江大学宁波科创中心',
    role: '软件工程师',
    detail: '软件与计算机视觉方向 · 多摄目标感知、工程化系统联调与算法落地验证',
    kind: 'work',
    tag: 'ZJU NINGBO // VISION & SW',
  },
  {
    period: '2026.01 – 2026.05',
    org: '宁波常青树信息技术',
    role: '项目开发工程师',
    detail: 'Java / Vue 制造运营管理（MOM）系统 · 核心业务模块研发与现场交付闭环',
    kind: 'work',
    tag: 'INDUSTRIAL MOM // JAVA + VUE',
  },
  {
    period: '2025.07 – 2025.09',
    org: '宁波佰贝软件',
    role: '软件开发工程师',
    detail: '企业 ERP 后端研发与复杂报表/事务 SQL 深度性能调优',
    kind: 'work',
    tag: 'ERP BACKEND // SQL TUNING',
  },
  {
    period: '2024 – 2026',
    org: '宁波财经学院',
    role: '计算机科学与技术 · 本科',
    detail: '专业成绩前 5% · 扎实计算机系统基础与全栈/AI 工程高频开源实践',
    kind: 'edu',
    tag: 'B.ENG CS // TOP 5%',
  },
];

export const TERMINAL_PRESETS = [
  {
    cmd: 'gengu --profile',
    label: '01 · 定位概览',
    lines: [
      'USER       郭子恒 (Gengu / @gengu312)',
      'ROLE       AI Agent 开发工程师 · Agent 后端与全栈工程师',
      'PRIMARY    Python · FastAPI · LangGraph · MCP · Hybrid RAG',
      'SECONDARY  Java 17/21 (Spring Boot 3) · TypeScript · Edge Vision',
      'BASE       浙江·宁波 (29.8683° N, 121.5440° E) · gengu312@163.com',
    ],
  },
  {
    cmd: 'bench --target deeplocals',
    label: '02 · RAG 评测',
    lines: [
      '[PIPELINE] Doc Parse -> BM25 + Vector -> RRF -> Cross-Encoder Rerank',
      '[EVAL]     Hit@5 = 90.0%   |   MRR@5 = 0.77   (Offline Eval Verified)',
      '[GATE]     Policy / Evidence Gate ENABLED (Zero-ungrounded tool exec)',
      '[LOAD]     100 Concurrent Streams -> End-to-End P95 = 1.1s',
    ],
  },
  {
    cmd: 'magpie status --chaos',
    label: '03 · 网关自愈',
    lines: [
      '[GATEWAY]  16+ LLM Providers Unified (OAuth + API Key Pool)',
      '[CLIENTS]  Codex CLI · Claude Code · Menu-Bar Live Quota Scheduler',
      '[CHAOS]    Fault Injection: 30 rounds -> 29 auto-healed (96.7% SLA)',
      '[BRIDGE]   UU-Bridge MCP active: Windows <-> macOS collaborative control',
    ],
  },
] as const;
