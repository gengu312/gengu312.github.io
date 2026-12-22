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
  url: 'https://ethanguo.dev',
  handle: 'ethanguo312',
  avatar: '/avatar.jpg',
  email: 'gzh31266@gmail.com',
  githubUrl: 'https://github.com/ethanguo312',
  xUrl: 'https://x.com/EthanGuo312',
  xHandle: '@EthanGuo312',
  brand: {
    zh: 'Ziheng Guo · Ethan',
    en: 'Ziheng Guo · Ethan',
  },
  metaTitle: {
    zh: 'Ziheng Guo · Ethan — AI Agent 工程师 · 一线落地（FDE）',
    en: 'Ziheng Guo · Ethan — AI Agent Engineer · FDE',
  },
  metaDescription: {
    zh: 'Ziheng Guo（Ethan），常驻宁波的 AI Agent 工程师，专注制造与外贸一线落地（FDE）、确定性 Harness 护栏、Fail-Closed 审批边界与 Local-First 开源工具。',
    en: 'Ziheng Guo (Ethan) is an AI Agent engineer in Ningbo focused on frontline manufacturing and trade deployments (FDE), deterministic harnesses, fail-closed write boundaries, and local-first open-source tools.',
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
      zh: 'AI Agent 工程师 · 一线落地（FDE）',
      en: 'AI Agent Engineer · Forward Deployed Engineering (FDE)',
    },
    lead: {
      zh: '我在宁波做制造与外贸一线的 AI Agent 落地，也维护 Local-First 开源工具。我关心的是：怎样让 Agent 算对报价、写准订单，并在信息不足时停下来。',
      en: 'I build AI agents for manufacturing and trade in Ningbo and maintain local-first open-source tools. My focus: helping agents calculate quotes accurately, record orders correctly, and stop when information is missing.',
    },
    status: {
      label: { zh: '当前状态', en: 'Current Status' },
      value: { zh: '开放交流与合作', en: 'Open to collaboration' },
    },
    chips: [
      { zh: 'FDE 一线落地', en: 'FDE · Enterprise Delivery' },
      { zh: '确定性 Harness', en: 'Deterministic Harness' },
      { zh: 'Local-First 开源', en: 'Local-First Open Source' },
    ],
    statement: {
      kicker: 'AI AGENT ENGINEERING · FDE',
      line1: 'Guard the boundary.',
      line2Lead: 'Then',
      line2Rest: 'automate.',
      sub: { zh: '好工程先守住边界，再谈自动化。', en: 'Hard boundaries first. Autonomy second.' },
      footLeft: 'NINGBO, CHINA',
      footRight: 'FDE / HARNESS / LOCAL-FIRST',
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
      zh: '联系我',
      en: 'Get in Touch',
    },
    talkNoticeLabel: {
      zh: '2026.12.20 · Grok Bot Meetup Ningbo 工程笔记',
      en: '2026.12.20 · Grok Bot Meetup Ningbo Note',
    },
    talkNoticeTitle: {
      zh: '《从本地优先到云端常驻：把 AI Agent 放进制造与外贸一线的 3 条 Harness 原则》',
      en: 'From Local-First to Cloud-Resident: 3 Harness Principles for Frontline AI Agents',
    },
  },
  nav: [
    { id: 'focus', label: { zh: '专注与合作', en: 'Focus' } },
    { id: 'work', label: { zh: '精选作品', en: 'Work' } },
    { id: 'notes', label: { zh: '工程笔记', en: 'Notes' } },
    { id: 'about', label: { zh: '关于与联系', en: 'About' } },
  ],
  focusSection: {
    eyebrow: '01 / FOCUS & COLLABORATION',
    title: {
      zh: '专注方向与合作方式',
      en: 'What I Do & How We Can Work Together',
    },
    intro: {
      zh: '我的日常工作，是在宁波做制造与外贸一线的 AI Agent 落地；业余时间投入 Local-First 开源工具与工作流实践。无论你是想交流技术、参与开源，还是正在考虑把 AI 用到企业业务里，都欢迎联系我。',
      en: 'My day job is frontline AI Agent deployment for manufacturing and trade in Ningbo. Outside work, I build local-first open-source tools and workflow experiments. Whether you would like to exchange ideas, contribute to open source, or explore bringing AI into your business, you are welcome to reach out.',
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
          zh: '从真实业务流程出发拆解工作流、做小步验证，再接入现有系统；比起演示效果，更在意上线后能不能稳定用下去。',
          en: 'Start from real workflows, validate in small steps, then integrate with existing systems — caring more about day-to-day reliability after launch than demo polish.',
        },
        deliverables: {
          zh: '工作流拆解 · 小步验证 · 系统集成',
          en: 'Workflow Mapping · Small-Step Validation · Integration',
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
          zh: '把算术、汇率与单据校验交给确定性脚本；高风险写回先预览、再确认，信息不全就停下；改动用独立上下文验收，修不好两轮就交给人判断。',
          en: 'Hand arithmetic, FX, and document checks to deterministic scripts; preview before high-risk writes and stop when information is incomplete; review changes in a clean context and escalate to a human after two failed rounds.',
        },
        deliverables: {
          zh: '确定性脚本 · 写回前确认 · 独立验收',
          en: 'Deterministic Scripts · Confirm Before Write · Independent Review',
        },
      },
      {
        index: '03',
        eyebrow: 'LOCAL-FIRST · OPEN SOURCE',
        title: {
          zh: 'Local-First 开源工具',
          en: 'Local-First Open-Source Tools',
        },
        description: {
          zh: '做数据留在本地、不绑定厂商的 Markdown 上下文体系、确定性 CLI、Agent Skills 与端侧原生工具，以开源形式分享。',
          en: 'Build plain-Markdown context systems, deterministic CLIs, Agent skills, and on-device utilities that keep data local and avoid vendor lock-in — shared as open source.',
        },
        deliverables: {
          zh: 'Agent Skills · 本地 CLI · 桌面工具',
          en: 'Agent Skills · Local CLIs · Native Apps',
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
          zh: '针对 Agent 工程里常见的两类失控：同上下文“自我说服”放行，以及自动修复反复空转。先跑机器检查，再对高风险改动做干净上下文的独立验收；只拦 P0/P1，两轮仍未通过就停下交人判断（来自个人工作流的经验做法）。',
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
            href: 'https://github.com/ethanguo312/l2-verifier',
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
            href: 'https://github.com/ethanguo312/lifeos-starter',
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
            href: 'https://github.com/ethanguo312/stashzero',
            external: true,
          },
          {
            label: { zh: 'workflow-replay-skills', en: 'workflow-replay-skills' },
            href: 'https://github.com/ethanguo312/workflow-replay-skills',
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
            href: 'https://github.com/ethanguo312/deepseek-live-caption',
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
          zh: '一份通用、已脱敏的工程骨架（不含任何具体企业或业务数据）：把系统拆成「LLM 理解意图 → 确定性脚本核算与校验 → 写回前预览与确认」三层，配合独立验收与操作留痕，让换模型时核心规则不跟着漂移，出异常时默认先停。',
          en: 'A generic, anonymized blueprint (no company or business data): split the system into (1) LLM intent parsing, (2) deterministic scripts for pricing and validation, and (3) preview-and-confirm before writes, plus independent review and audit trails — so core rules stay put when models change, and anomalies stop the flow by default.',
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
        zh: '我是 Ziheng Guo（Ethan），常驻宁波的 AI Agent 工程师，做一线落地（FDE）。日常以 Python、TypeScript、Swift 与 Java 构建确定性工具链与业务系统，相信“好工程先守住边界，再谈自动化”。',
        en: 'I am Ziheng Guo (Ethan), an AI Agent engineer and Forward Deployed Engineering practitioner based in Ningbo, China. Working daily with Python, TypeScript, Swift, and Java, I focus on systems that establish hard engineering boundaries before chasing autonomy.',
      },
      {
        zh: '工作之外，长期维护本地优先（Local-First）开源项目，也持续打磨自己的 Agent 工作流。',
        en: 'Outside work, I maintain local-first open-source tools and keep refining my own agent workflows.',
      },
      {
        zh: '这里记录着我的开源项目、工程笔记与工作流实践，欢迎随便看看；有共鸣的话题，欢迎直接联系我。',
        en: 'Here I share my open-source projects, engineering notes, and workflow experiments. Take a look around — and if something resonates, feel free to reach out.',
      },
    ],
    stackLabel: {
      zh: '常用工程栈',
      en: 'Core Engineering Stack',
    },
    stackLine:
      'Python · TypeScript · Swift · Java · Astro / React · Agent Harness & MCP · Local-First CLI · Apple Silicon MLX',
    contactNote: {
      zh: '欢迎通过邮件或 X 联系我；在宁波的线下活动遇见，也可以直接过来聊聊。',
      en: 'Email or X works best — or just come say hi at meetups in Ningbo.',
    },
    collabLabel: {
      zh: '合作与交流',
      en: 'Collaborate & Connect',
    },
    collabItems: [
      {
        zh: '开源项目：欢迎 Star、反馈、Issue 与 PR',
        en: 'Open source: stars, feedback, issues, and PRs are all welcome',
      },
      {
        zh: 'Agent 工作流与工程护栏：欢迎技术交流，也接受咨询与小范围项目协作',
        en: 'Agent workflows and guardrails: technical exchange, consulting, and focused project collaborations',
      },
    ],
    teamNote: {
      zh: '企业 AI 落地：我目前在 NOXDI 任职，团队专注企业级 AI 落地，欢迎联系我或访问',
      en: 'Enterprise AI deployment: I work at NOXDI, where the team helps companies put AI into production. If you are exploring something similar, reach out or visit',
    },
    teamUrl: 'https://www.noxdi.ai/',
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
