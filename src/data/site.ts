export interface BilingualText {
  zh: string;
  en: string;
}

export interface FocusPillar {
  index: string;
  eyebrow: string;
  title: BilingualText;
  description: BilingualText;
  deliverables: BilingualText;
}

export interface WorkLink {
  label: BilingualText;
  href: string;
  external?: boolean;
}

export interface CuratedWork {
  id: string;
  index: string;
  kind: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlights: BilingualText[];
  tags: string[];
  links: WorkLink[];
  featuredWide?: boolean;
}

export const SITE = {
  url: 'https://gengu312.github.io',
  handle: 'gengu312',
  avatar: '/avatar.jpg',
  email: 'gzh31266@gmail.com',
  githubUrl: 'https://github.com/gengu312',
  xUrl: 'https://x.com/gengu_312',
  xHandle: '@gengu_312',
  brand: {
    zh: 'Ziheng Guo · Ethan',
    en: 'Ziheng Guo · Ethan',
  },
  metaTitle: {
    zh: 'Ziheng Guo · Ethan — AI Agent 工程与一线落地实践者 (FDE)',
    en: 'Ziheng Guo · Ethan — AI Agent Engineer & FDE Practitioner',
  },
  metaDescription: {
    zh: 'Ziheng Guo（Ethan），常驻宁波的 AI Agent 工程与一线落地实践者（FDE），专注确定性 Harness 护栏、Fail-Closed 审批边界与 Local-First 工具。',
    en: 'Ziheng Guo (Ethan), an AI Agent engineer and Forward Deployed Engineering (FDE) practitioner in Ningbo, focused on deterministic harnesses, fail-closed write boundaries, and local-first tools.',
  },
  location: {
    zh: '中国 · 宁波',
    en: 'Ningbo, China',
  },
  hero: {
    eyebrow: {
      zh: 'NINGBO, CHINA · AI AGENT ENGINEERING & FDE',
      en: 'NINGBO, CHINA · AI AGENT ENGINEERING & FDE',
    },
    role: {
      zh: 'AI Agent 工程与一线落地实践者（FDE）',
      en: 'AI Agent Engineer & Forward Deployed Engineering (FDE) Practitioner',
    },
    lead: {
      zh: '专注确定性 Harness 护栏、Fail-Closed 审批边界与 Local-First 工具。把 AI Agent 从演示原型推进到制造、外贸与日常工作流里的可靠交付。',
      en: 'Focused on deterministic harnesses, fail-closed write boundaries, and local-first tools — turning AI Agent prototypes into dependable systems for frontline operations and daily workflows.',
    },
    primaryCta: {
      zh: '精选作品',
      en: 'Selected Work',
    },
    secondaryCta: {
      zh: '工程笔记',
      en: 'Engineering Notes',
    },
    tertiaryCta: {
      zh: '交流合作',
      en: 'Collaborate',
    },
    talkNoticeLabel: {
      zh: '2026.12.20 · Grok Bot Meetup Ningbo 分享全文',
      en: '2026.12.20 · Grok Bot Meetup Ningbo Note',
    },
    talkNoticeTitle: {
      zh: '《从本地优先到云端常驻：把 AI Agent 放进制造与外贸一线的 3 条 Harness 铁律》',
      en: 'From Local-First to Cloud-Resident: 3 Harness Rules for Production AI Agents',
    },
  },
  nav: [
    { id: 'focus', label: { zh: '能力与合作', en: 'Focus' } },
    { id: 'work', label: { zh: '精选作品', en: 'Work' } },
    { id: 'notes', label: { zh: '工程笔记', en: 'Notes' } },
    { id: 'about', label: { zh: '关于与联系', en: 'About' } },
  ],
  focusSection: {
    eyebrow: '01 / FOCUS & COLLABORATION',
    title: {
      zh: '我在做什么，以及如何合作',
      en: 'What I Work On & How We Can Collaborate',
    },
    intro: {
      zh: '开放合作（Open to Collaborations）：覆盖大/中/小企业一线 AI Agent 落地与 FDE 工程交付，也欢迎技术同行、朋友与个人团队就轻量工具、架构复盘或确定性工作流展开合作。',
      en: 'Open to Collaborations: working across enterprise frontline AI deployment (FDE) as well as selective lightweight engineering builds, architecture reviews, and technical advisory with peers and founders.',
    },
    pillars: [
      {
        index: '01',
        eyebrow: 'FDE · ENTERPRISE DELIVERY',
        title: {
          zh: '企业一线 AI Agent 落地',
          en: 'Frontline Enterprise AI Deployment (FDE)',
        },
        description: {
          zh: '深入真实业务流程做现场诊断、工作流拆解与 PoC 验证，打通现有业务系统与数据边界，不交付停留在幻灯片上的概念 Demo。',
          en: 'From on-site workflow discovery and rapid PoC validation to production integration with existing systems — anchored on measurable operational outcomes rather than slideware demos.',
        },
        deliverables: {
          zh: '业务诊断 · PoC 验证 · 系统集成与上线交付',
          en: 'Discovery · PoC Validation · Production Integration',
        },
      },
      {
        index: '02',
        eyebrow: 'HARNESS · GUARDRAILS',
        title: {
          zh: '确定性 Harness 与工程护栏',
          en: 'Deterministic Harnesses & Guardrails',
        },
        description: {
          zh: '把高频算术、汇率与单据校验下沉为 0-Token 确定性脚本；为高危写回建立代码级 Fail-Closed 两段式门禁，并以独立验收加硬 2 轮熔断兜底。',
          en: 'Sink arithmetic and strict business rules into 0-token scripts, enforce code-level fail-closed two-phase writes for sensitive mutations, and verify changes with clean-context checks and hard 2-round fuses.',
        },
        deliverables: {
          zh: '0-Token 规则脚本 · Fail-Closed 审批 · 分层验收协议',
          en: '0-Token Scripts · Fail-Closed Gates · Tiered Verification',
        },
      },
      {
        index: '03',
        eyebrow: 'LOCAL-FIRST · CUSTOM BUILD',
        title: {
          zh: 'Local-First 工具与定制工程协作',
          en: 'Local-First Tools & Custom Engineering',
        },
        description: {
          zh: '设计数据留存本地、无厂商锁定的 Markdown 上下文体系、确定性 CLI、Agent Skills 与端侧原生工具，兼顾企业内部效率工具与个人/朋友轻量项目协作。',
          en: 'Build zero-lock-in Markdown context systems, deterministic CLIs, Agent skills, and native on-device utilities — serving both internal enterprise teams and lightweight peer collaborations.',
        },
        deliverables: {
          zh: 'Agent Skills · 本地 CLI / 桌面工具 · 架构咨询',
          en: 'Agent Skills · Local CLIs & Native Apps · Advisory',
        },
      },
    ] as FocusPillar[],
  },
  workSection: {
    eyebrow: '02 / SELECTED WORK',
    title: {
      zh: '策展精选作品',
      en: 'Selected Work',
    },
    intro: {
      zh: '只保留最具代表性的开源工程与可复用落地骨架，涵盖 Agent 验收护栏、本地优先上下文 OS、高确定性 CLI、端侧语音工程与一线业务抽象架构。',
      en: 'A curated set of open-source systems and reusable field architectures covering independent verification harnesses, local-first context management, deterministic CLIs, and on-device engineering.',
    },
    items: [
      {
        id: 'l2-verifier',
        index: '01',
        kind: { zh: '开源协议 · Agent Harness', en: 'Open Source · Agent Harness' },
        title: { zh: 'l2-verifier', en: 'l2-verifier' },
        subtitle: {
          zh: '分层独立验收与硬 2 轮熔断协议',
          en: 'Tiered Independent Verification & Hard 2-Round Fuse',
        },
        description: {
          zh: '解决复杂 Agent 工程中最常见的两类失控：同上下文“自我说服”放行，以及自动修复死循环空转。坚持先机验、后对抗，高危改动拉干净独立上下文验收，只拦截 P0/P1，两轮未绿即刻熔断交人裁决。',
          en: 'Addresses two core failure modes in autonomous coding workflows: same-context self-persuasion and runaway retry loops. Runs deterministic L1 checks before clean-context L2 browser fuzzing or heterogeneous read-only diff review, blocking only on P0/P1 with a hard 2-round circuit breaker.',
        },
        highlights: [
          { zh: 'L1 类型 / Lint / 测试硬门禁优先', en: 'L1 deterministic checks before adversarial review' },
          { zh: '独立干净上下文验收 + 硬 2 轮熔断', en: 'Clean-context verifier + hard 2-round escalation fuse' },
        ],
        tags: ['Agent Skill', 'Harness', 'L1/L2 QA'],
        links: [
          {
            label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
            href: 'https://github.com/gengu312/l2-verifier',
            external: true,
          },
        ],
      },
      {
        id: 'lifeos-starter',
        index: '02',
        kind: { zh: '开源项目 · Local-First OS', en: 'Open Source · Local-First OS' },
        title: { zh: 'lifeos-starter', en: 'lifeos-starter' },
        subtitle: {
          zh: '纯本地 Markdown 个人上下文操作系统',
          en: 'Zero-Lock-In Personal Context OS in Plain Markdown',
        },
        description: {
          zh: '坚持 File over App 理念：把个人长期目标、知识沉淀与项目状态全部留在本地纯 Markdown 文件系统中，结合半小时冷启动 Bootstrap Skill，让不同时期、不同厂商的 AI Agent 都能直接读取你的长期上下文。',
          en: 'Built on the File-over-App principle: stores personal goals, evergreen notes, and active project memory in plain local Markdown with a 30-minute bootstrap skill, keeping your personal context portable across models and tools.',
        },
        highlights: [
          { zh: '纯文本目录结构，完全脱离封闭 SaaS 锁定', en: 'Plain-file architecture with zero vendor lock-in' },
          { zh: '面向人机共同读写的长期记忆边界', en: 'Shared memory layer legible to both humans and agents' },
        ],
        tags: ['Markdown', 'Python', 'Local-First'],
        links: [
          {
            label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
            href: 'https://github.com/gengu312/lifeos-starter',
            external: true,
          },
        ],
      },
      {
        id: 'stashzero',
        index: '03',
        kind: { zh: '开源工具 · 确定性 CLI & Skill', en: 'Open Source · Deterministic CLI & Skill' },
        title: { zh: 'stashzero', en: 'stashzero' },
        subtitle: {
          zh: '跨平台收藏夹 Inbox Zero 与高确定性复核流',
          en: 'Deterministic Cross-Platform Bookmark Inbox Zero CLI',
        },
        description: {
          zh: '将散落多平台的收藏内容整理为可核验的知识资产：内置 10 类平台导出连接器、人工复核与备忘保留、多模态解析、强校验入库门禁与 Obsidian / Markdown / Notion 输出，避免大模型批处理漏项与误删。同类离线确定性复核思路也沉淀于 workflow-replay-skills。',
          en: 'Turns fragmented bookmarks into verified local knowledge via 10 platform connectors, human-in-the-loop memo preservation, multimodal extraction, and a hard verification gate before writing to Obsidian, Markdown, or Notion. Related offline replay and decision-trace workflows are also open-sourced in workflow-replay-skills.',
        },
        highlights: [
          { zh: '确定性 CLI 负责抓取、校验与安全清理', en: 'Deterministic CLI handles export, validation, and safe cleanup' },
          { zh: '支持离线可追溯复核与多端本地归档', en: 'Traceable offline review with local-first knowledge sinks' },
        ],
        tags: ['Python', 'CLI', 'Agent Skill'],
        links: [
          {
            label: { zh: 'stashzero', en: 'stashzero' },
            href: 'https://github.com/gengu312/stashzero',
            external: true,
          },
          {
            label: { zh: 'workflow-replay-skills', en: 'workflow-replay-skills' },
            href: 'https://github.com/gengu312/workflow-replay-skills',
            external: true,
          },
        ],
      },
      {
        id: 'deepseek-live-caption',
        index: '04',
        kind: { zh: '开源项目 · 端侧系统工程', en: 'Open Source · On-Device Engineering' },
        title: { zh: 'deepseek-live-caption', en: 'deepseek-live-caption' },
        subtitle: {
          zh: 'macOS CoreAudio + 本地 MLX ASR 实时双语字幕',
          en: 'Native macOS Real-Time Bilingual Captions via CoreAudio & Local MLX',
        },
        description: {
          zh: '面向跨语种会议的端侧原生工具：通过 macOS CoreAudio Process Tap 直接捕获系统音频，在 Apple Silicon 上运行本地 MLX 语音识别（Cohere 2.0 / Qwen3-ASR）并流式输出双语字幕与 Markdown 逐字稿，支持共享屏幕隐身浮窗。',
          en: 'Native macOS utility for cross-language meetings: captures system audio via CoreAudio Process Tap, runs local MLX speech recognition (Cohere 2.0 / Qwen3-ASR) on Apple Silicon, streams bilingual captions with screen-share stealth mode, and saves clean Markdown transcripts.',
        },
        highlights: [
          { zh: '系统音频零虚拟声卡直采 + 本地低延迟转写', en: 'Direct CoreAudio tap without virtual audio drivers' },
          { zh: '原生 Swift 浮窗与共享屏幕自动隐身', en: 'Native Swift overlay with screen-share stealth mode' },
        ],
        tags: ['Swift', 'Python', 'CoreAudio', 'MLX'],
        links: [
          {
            label: { zh: 'GitHub 仓库', en: 'GitHub Repo' },
            href: 'https://github.com/gengu312/deepseek-live-caption',
            external: true,
          },
        ],
      },
      {
        id: 'frontline-agent-blueprint',
        index: '05',
        kind: { zh: '工程方法论 · 匿名抽象骨架', en: 'Architecture Pattern · Anonymized Blueprint' },
        title: {
          zh: '一线制造与外贸 AI Agent 落地架构骨架',
          en: 'Production AI Agent Blueprint for Manufacturing & Trade',
        },
        subtitle: {
          zh: '面向报价核算、单据校验与主数据写回的三层解耦护栏架构',
          en: 'Three-Layer Guardrail Architecture for Quoting, Document QA & Master-Data Writes',
        },
        description: {
          zh: '从宁波制造与外贸一线真实交付中抽象出的通用工程骨架（不含任何具体企业或敏感数据）：将系统严格拆分为「LLM 模糊意图解析层 → 0-Token 确定性核算与规则层 → 代码级 Fail-Closed 两段式写回门禁」，并辅以独立上下文验收与完整审计追踪，确保换模型不丢底线、出异常默认锁门。',
          en: 'A vendor-neutral, fully anonymized blueprint distilled from frontline manufacturing and foreign trade deployments: strictly separates (1) LLM fuzzy intent parsing, (2) 0-token deterministic pricing/validation scripts, and (3) code-level fail-closed two-phase write gates with full audit trails — ensuring model swaps never compromise operational invariants.',
        },
        highlights: [
          { zh: '意图理解与确定性账本彻底解耦', en: 'Strict separation between fuzzy intent and deterministic ledgers' },
          { zh: '预览校验 → 令牌/人工确认 → 幂等写回', en: 'Structured preview → human/token approval → idempotent write' },
        ],
        tags: ['FDE Pattern', '0-Token Core', 'Fail-Closed', 'Audit Trail'],
        links: [
          {
            label: { zh: '阅读完整架构笔记', en: 'Read Architecture Note' },
            href: '/notes/three-harness-rules/',
            external: false,
          },
        ],
        featuredWide: true,
      },
    ] as CuratedWork[],
  },
  notesSection: {
    eyebrow: '03 / NOTES & WRITING',
    title: {
      zh: '工程笔记',
      en: 'Notes & Writing',
    },
    intro: {
      zh: '记录一线 Agent 工程实践、确定性护栏设计与本地优先系统的长期思考。',
      en: 'Long-form engineering notes on frontline Agent deployments, deterministic guardrails, and local-first software design.',
    },
  },
  aboutSection: {
    eyebrow: '04 / ABOUT & CONTACT',
    title: {
      zh: '关于与联系',
      en: 'About & Contact',
    },
    bioParagraphs: [
      {
        zh: '我是 Ziheng Guo（Ethan），常驻宁波的 AI Agent 工程与一线落地实践者。日常以 Python、TypeScript、Swift 与 Java 构建确定性工具链与业务系统，相信“好工程先守住边界，再谈自动化”。',
        en: 'I am Ziheng Guo (Ethan), an AI Agent engineer and Forward Deployed Engineering practitioner based in Ningbo, China. Working daily with Python, TypeScript, Swift, and Java, I focus on systems that establish hard engineering boundaries before chasing autonomy.',
      },
      {
        zh: '目前在宁波夕昱科技（NOXDI）从事一线制造与外贸方向的 AI Agent 落地工程，负责从业务现场诊断、确定性规则抽象到系统集成上线的端到端交付。工作之外，长期维护本地优先（Local-First）开源项目与 Agent Harness 规范。',
        en: 'I currently work on frontline AI Agent deployment for manufacturing and foreign trade operations at NOXDI (Ningbo), covering on-site discovery, deterministic workflow design, and production system integration. Outside work, I maintain local-first tools and open-source Agent harness workflows.',
      },
      {
        zh: '保持开放合作心态：无论是大/中/小企业的 AI 一线落地、FDE 试点与工程护栏建设，还是同行、朋友与个人团队的轻量项目协作与技术咨询，都欢迎直接联系交流。',
        en: 'Open to Collaborations — whether exploring enterprise AI deployment, FDE pilots, and production harness architecture, or collaborating with peers and founders on focused engineering builds and technical advisory.',
      },
    ],
    stackLabel: {
      zh: '常用工程栈',
      en: 'Core Engineering Stack',
    },
    stackLine:
      'Python · TypeScript · Swift · Java · Astro / React · Agent Harness & MCP · Local-First CLI · Apple Silicon MLX',
    contactNote: {
      zh: '欢迎通过邮件联系合作或技术交流；如果在宁波线下技术活动偶遇，也欢迎茶歇直接聊。',
      en: 'Feel free to reach out via email for collaborations or engineering discussions — or say hello in person at local meetups in Ningbo.',
    },
    copyLabel: {
      zh: '复制邮箱',
      en: 'Copy',
    },
    copiedLabel: {
      zh: '已复制',
      en: 'Copied',
    },
  },
} as const;
