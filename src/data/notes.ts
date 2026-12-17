import type { BilingualText } from './site';

export interface EssaySection {
  id: string;
  eyebrow?: string;
  heading: BilingualText;
  paragraphs: BilingualText[];
  bullets?: BilingualText[];
  diagram?: {
    caption: BilingualText;
    zh: string;
    en: string;
  };
  quote?: BilingualText;
}

export interface BoundaryRow {
  dimension: BilingualText;
  localFirst: BilingualText;
  cloudResident: BilingualText;
}

export const FEATURED_ESSAY = {
  slug: 'three-harness-rules',
  href: '/notes/three-harness-rules/',
  date: '2026-12-20',
  event: {
    zh: 'Grok Bot Meetup Ningbo · 现场分享整理版',
    en: 'Grok Bot Meetup Ningbo · Extended Talk Note',
  },
  readTime: {
    zh: '阅读约 6 分钟',
    en: '6 min read',
  },
  title: {
    zh: '从本地优先到云端常驻：把 AI Agent 放进制造与外贸一线的 3 条 Harness 铁律',
    en: 'From Local-First to Cloud-Resident: 3 Harness Rules for Deploying AI Agents in Frontline Manufacturing & Trade',
  },
  summary: {
    zh: '做 Demo 卷的是模型有多聪明；但进到制造和外贸一线，老板和工程师真正担心的，是算错账、写乱库，出事没人兜底。不管 Agent 跑在家里常开的 Mac mini 还是云端常驻电脑，决定它能不能真正上岗的，是外面那层确定性 Harness 工程护栏。',
    en: 'Demos compete on how clever a model looks; frontline manufacturing and trade operations worry about miscalculated quotes, corrupted ledgers, and silent failures with no fallback. Whether an Agent runs on a local Mac mini or a 24/7 cloud computer, what determines production readiness is the deterministic Harness wrapped around it.',
  },
  keyTakeaways: [
    {
      zh: '铁律 01：算术与高频确定性规则下沉为 0-Token 脚本',
      en: 'Rule 01: Sink arithmetic and rigid business rules into 0-token deterministic scripts',
    },
    {
      zh: '铁律 02：高危写回两段式，代码级 Fail-Closed 默认锁门',
      en: 'Rule 02: Enforce two-phase writes with code-level Fail-Closed approval gates',
    },
    {
      zh: '铁律 03：干活的模型不验收自己，独立上下文验收 + 硬 2 轮熔断',
      en: 'Rule 03: Never let the builder grade its own work — clean-context verification + hard 2-round fuse',
    },
  ],
  introParagraphs: [
    {
      zh: '今天很多讨论都在聚焦云端常驻 Agent——给模型一台 7×24 小时在线的电脑，让它跨平台替人巡检、收发信息、自动执行任务。我本人长期是重度 Local-First 实践者，平时把个人上下文和核心脚本留在本地 Mac mini 节点上运行；而在宁波一线帮制造与外贸团队落地 AI Agent 的过程中，我们反复确认了一件与“本地还是云端”无关的底层事实：',
      en: 'Much of today’s conversation centers on cloud-resident Agents — giving a model a 24/7 remote computer to monitor channels, coordinate workflows, and execute tasks autonomously. Personally, I have long been a Local-First builder running personal context and deterministic workflows on a local Mac mini. Yet through frontline AI Agent deployments for manufacturing and foreign trade teams in Ningbo, one invariant keeps surfacing regardless of where the Agent runs:',
    },
    {
      zh: '在展示间里做 Demo，比拼的是模型够不够聪明、回复够不够惊艳；但真正进到工厂与外贸一线，业务负责人和工程团队最担心的从来不是“模型文采好不好”，而是——算错一笔报价、写脏一条单据、发错一份对外确认，省下来的十天效率瞬间清零，而且出事没人兜底。',
      en: 'In a demo room, teams compete on how impressive a model sounds. On the factory floor or an export desk, owners and engineers rarely worry about eloquence. Their real fear is concrete: a miscalculated quote, a corrupted ERP record, or an unintended external confirmation that wipes out ten days of saved effort with no clear accountability.',
    },
    {
      zh: '模型能力决定上限，但决定一个 Agent 能不能真正“上岗”的，是包在模型外面的那层 Harness（工程护栏）。以下是在真实一线交付里踩坑沉淀下来的 3 条硬原则。',
      en: 'Model intelligence sets the ceiling, but what determines whether an Agent can actually hold a production job is the Harness wrapped around it. Below are three hard-won engineering rules distilled from frontline delivery.',
    },
  ],
  sections: [
    {
      id: 'rule-01',
      eyebrow: 'RULE 01 / 03 · DETERMINISTIC CORE',
      heading: {
        zh: '铁律一：算术与高频确定性规则，坚决不交给大模型，下沉成 0-Token 脚本',
        en: 'Rule 01: Keep Arithmetic and Rigid Business Rules Out of the LLM — Sink Them into 0-Token Scripts',
      },
      paragraphs: [
        {
          zh: '外贸与制造业务里充斥着规则刚性极高的工作：阶梯报价核算、汇率与税费换算、箱规体积与毛净重折算、SKU 编码与单据字段完整性校验。这类任务没有任何“创意空间”——对就是对，差一个小数点就是真金白银的损失。',
          en: 'Manufacturing and foreign trade workflows are dense with zero-tolerance rules: tiered quoting, FX and tax conversions, carton volume and gross/net weight calculations, SKU format validation, and mandatory document field checks. These tasks have no room for probabilistic creativity — a single decimal slip translates directly into financial loss.',
        },
        {
          zh: '把这些规则塞进系统提示词（System Prompt）让大模型靠概率“心算”，不仅消耗 Token、拉高延迟，更会在上下文变长、多币种混排或表格列序微调时偶发幻觉。更稳妥的工程分工是彻底解耦：大模型只负责听懂非结构化人话、拆解业务意图、提取并拼装结构化参数；一旦进入计算、查表与校验环节，一律调用本地或服务端确定性脚本执行。',
          en: 'Stuffing those formulas into a System Prompt and hoping an LLM does reliable mental math wastes tokens, adds latency, and inevitably hallucinates under long contexts or shifted table columns. The dependable engineering boundary is strict separation: let the LLM parse unstructured human intent and assemble structured parameters, then hand every calculation, lookup, and validation to deterministic code.',
        },
      ],
      bullets: [
        {
          zh: '同一输入 100% 可复现，回归测试可以像传统后端一样用单元测试钉死；',
          en: '100% reproducible outputs for identical inputs, testable with standard unit and property tests;',
        },
        {
          zh: 'Token 消耗、推理延迟与算术幻觉同步归零；',
          en: 'Zero token overhead, near-zero execution latency, and zero arithmetic hallucination;',
        },
        {
          zh: '底层模型更换或升级时，核心业务账本逻辑不受提示词漂移影响。',
          en: 'Upgrading or swapping the underlying model never introduces prompt-drift regressions into core ledgers.',
        },
      ],
      diagram: {
        caption: {
          zh: '职责切分：模糊意图归模型，确定账本归代码',
          en: 'Boundary split: fuzzy intent stays with the LLM; deterministic ledgers stay in code',
        },
        zh: `自然语言 / 非标表格 / 邮件附件
        │
        ▼
┌──────────────────────────────┐
│  LLM 意图层（处理模糊世界）    │  听懂需求 · 抽取字段 · 拼装 JSON 参数
└──────────────┬───────────────┘
               │  结构化参数（Schema 校验）
               ▼
┌──────────────────────────────┐
│  确定性脚本（守住确定账本）    │  报价 / 汇率 / 单位换算 / 单据规则校验
└──────────────────────────────┘  [ 0 Token · 0 幻觉 · 100% 可复现 ]`,
        en: `Natural Language / Unstructured Sheets / Email Attachments
        │
        ▼
┌────────────────────────────────────────┐
│  LLM Intent Layer (Fuzzy World)        │  Parse request · Extract fields · Build typed JSON
└───────────────────┬────────────────────┘
                    │  Schema-validated payload
                    ▼
┌────────────────────────────────────────┐
│  Deterministic Scripts (Fixed Ledger)  │  Pricing / FX / Units / Document Invariants
└────────────────────────────────────────┘  [ 0 Tokens · 0 Hallucination · 100% Reproducible ]`,
      },
      quote: {
        zh: '“大模型负责理解模糊的世界，代码负责守住确定的账本。”',
        en: '“Let LLMs interpret the fuzzy world; let deterministic code guard the ledger.”',
      },
    },
    {
      id: 'rule-02',
      eyebrow: 'RULE 02 / 03 · FAIL-CLOSED GATE',
      heading: {
        zh: '铁律二：高危写回走两段式，代码级默认关门（Fail-Closed）',
        en: 'Rule 02: Enforce Two-Phase High-Risk Writes with Code-Level Fail-Closed Gates',
      },
      paragraphs: [
        {
          zh: '当 Agent 开始接入 ERP、订单库、报价单发送或关键状态流转，靠在 Prompt 里反复叮嘱“请务必谨慎核对，未经确认不要提交”，在工程上等同于祈祷。只要运行轮次足够多，模型终究会在某个边界场景下越权直写。',
          en: 'Once an Agent touches ERP records, order tables, external quote dispatch, or critical state transitions, writing “please double-check carefully before submitting” in the prompt is engineering wishful thinking. Over enough runs, an autonomous loop will eventually bypass soft instructions.',
        },
        {
          zh: '所有会产生外部副作用或修改主数据的写回操作，必须在代码层强制拆成两段式流水线：第一步仅允许生成结构化变更预览（Diff）与前置预检清单，完全无副作用；第二步必须携带校验通过后的确认令牌或人工审批回执，才开放真正写回。只要出现必填字段缺失、上游超时、主数据冲突或语义歧义，门禁代码默认锁门（Fail-Closed），绝不猜着往下填。',
          en: 'Every action with external side effects or master-data mutations must be split into two code-enforced phases: Phase 1 produces a side-effect-free structured change preview (diff) and preflight checklist; Phase 2 executes the write only with a validated approval token or explicit human confirmation. On any missing required field, upstream timeout, conflict, or ambiguity, the gate defaults to locked (Fail-Closed) rather than guessing.',
        },
      ],
      diagram: {
        caption: {
          zh: '代码级两段式写回与默认锁门路径',
          en: 'Code-enforced two-phase write pipeline with Fail-Closed fallback',
        },
        zh: `[ 1. 生成变更预览 ] ──▶ [ 2. 代码预检门禁 ] ──▶ { 人工 / 令牌放行 } ──▶ [ 幂等安全写回 ]
                              │
                    缺失 / 超时 / 冲突 / 歧义
                              ▼
                   [ × FAIL-CLOSED 默认锁门 ]
                   （阻断执行 · 保留上下文 · 交人处理）`,
        en: `[ 1. Change Preview ] ──▶ [ 2. Code Preflight ] ──▶ { Human / Token Gate } ──▶ [ Idempotent Write ]
                                 │
                   Missing / Timeout / Conflict / Ambiguity
                                 ▼
                      [ × FAIL-CLOSED LOCK ]
                      (Abort write · Preserve context · Escalate)`,
      },
      quote: {
        zh: '“宁可停下来等十秒，也绝不悄悄写脏一条数据。”',
        en: '“Better to pause ten seconds for approval than silently corrupt a single record.”',
      },
    },
    {
      id: 'rule-03',
      eyebrow: 'RULE 03 / 03 · INDEPENDENT VERIFICATION',
      heading: {
        zh: '铁律三：干活的模型绝不验收自己——分层独立验收 + 硬 2 轮熔断',
        en: 'Rule 03: Never Let the Builder Grade Its Own Work — Tiered Verification & Hard 2-Round Fuse',
      },
      paragraphs: [
        {
          zh: '不论是让 Agent 写业务代码，还是让它执行跨步骤自动化任务，最常见的两个坑恰恰处于光谱两端：一端是“同上下文自己验自己”，模型刚刚写完的推理路径还在上下文里，复查时天然偏向为自己辩护、草率放行；另一端是“无刹车片的自动修复循环”，一旦遇到环境问题或规格歧义，云端或后台任务半夜空转几十轮，既修不好又烧干额度。',
          en: 'Whether an Agent writes production code or runs multi-step automation, two failure modes sit at opposite extremes. On one end is same-context self-review: because the model’s own justification is still in context, it tends to rationalize its mistakes and rubber-stamp the output. On the other end is an unbounded auto-fix loop: when hitting an ambiguous requirement or flaky dependency, a background job spins overnight, burning tokens without converging.',
        },
        {
          zh: '我把这套团队高频使用的防坑协议抽离开源为 l2-verifier，核心只围绕三条纪律：',
          en: 'I distilled our verification workflow into an open-source skill, l2-verifier, organized around three strict disciplines:',
        },
      ],
      bullets: [
        {
          zh: '先机验、后对抗：L1 确定性门禁（类型检查、Lint、单测、契约校验）必须先全绿，机器能判定的绝不浪费模型嘴聊；',
          en: 'Machine checks before adversarial review: L1 deterministic gates (types, lint, unit/contract tests) must pass first; never spend tokens debating what code can assert;',
        },
        {
          zh: '干净独立上下文做 L2 验收：涉及核心交互、权限、资金或写回链路时，拉起不继承开发过程偏见的独立 Verifier（前端做真实浏览器探索式 Fuzz，高危后端做异构只读 Diff 审查）；',
          en: 'Clean-context L2 verification: for critical UI flows, auth, billing, or write paths, launch an independent verifier without the builder’s reasoning history (exploratory browser testing or heterogeneous read-only diff review);',
        },
        {
          zh: '仅 P0/P1 阻断 + 硬 2 轮熔断：次要风格建议记录不阻断；如果修复进入第 2 轮仍未全绿，强制停机并把根因与观察证据交给人裁决，严禁无限续跑。',
          en: 'Block only on P0/P1 + hard 2-round fuse: minor polish notes never block release; if round 2 still fails to clear P0/P1, stop immediately and hand concrete evidence to a human decision-maker.',
        },
      ],
      quote: {
        zh: '“别让选手兼裁判，也别让自动修复没有刹车片。”',
        en: '“Don’t let the player referee the match, and never ship an auto-fix loop without brakes.”',
      },
    },
  ] as EssaySection[],
  openQuestion: {
    eyebrow: 'OPEN QUESTION · ARCHITECTURE CUT',
    heading: {
      zh: '一个仍在实践中的开放问题：本地优先与云端常驻，最佳切分线画在哪？',
      en: 'An Open Architecture Question: Where Is the Clean Cut Between Local-First and Cloud-Resident?',
    },
    paragraphs: [
      {
        zh: '呼应这场活动的主题：我平时把个人底牌、长期笔记和核心主数据都用纯 Markdown 留在本地（也开源了 lifeos-starter），同时也在观察 Grok Bot 这类 7×24 云端常驻电脑带来的新能力。它们并不是非此即彼的对立面，而更像一套混合系统的前后两层。',
        en: 'Bringing this back to the meetup theme: I keep my personal notes, long-term memory, and sensitive scripts in plain local Markdown (open-sourced as lifeos-starter), while closely watching what 24/7 cloud-resident Agents like Grok Bot unlock. Rather than opposing camps, they look more like two complementary layers of a single architecture.',
      },
      {
        zh: '真正值得一线工程团队反复推敲的，是两者之间的边界切分——哪些数据与确定性校验必须留在本地或企业内网，哪些跨平台巡检、信息聚合与异步跟进最适合交给云端常驻节点？下面是我目前的参考切分框架，也很欢迎在评论、邮件或线下交流中交换你的实战看法：',
        en: 'The practical design question for engineering teams is where to draw the boundary: which master data and deterministic checks must stay local or on-premise, and which 24/7 cross-platform monitoring or asynchronous tasks belong in a cloud-resident runtime? Below is my current working split — I would love to compare notes over email or in person:',
      },
    ],
    rows: [
      {
        dimension: { zh: '核心定位', en: 'Primary Role' },
        localFirst: {
          zh: '主数据保险箱、确定性规则引擎、个人长期上下文（如 lifeos-starter）',
          en: 'Master-data vault, deterministic rule engine, long-term personal context (e.g., lifeos-starter)',
        },
        cloudResident: {
          zh: '7×24 异步值守、跨平台消息巡检、定时公开信息汇总与多端路由',
          en: '24/7 asynchronous watch, cross-platform channel triage, scheduled public research & routing',
        },
      },
      {
        dimension: { zh: '写回权限', en: 'Write Authority' },
        localFirst: {
          zh: '持有最终审批权、本地签名与高危写回的 Fail-Closed 最终门禁',
          en: 'Holds final approval authority, local credentials, and Fail-Closed write gates',
        },
        cloudResident: {
          zh: '默认只读或生成草稿预览（Draft / Proposal），高危动作回传本地或人工放行',
          en: 'Read-only or draft/proposal generation by default; high-risk actions require explicit sign-off',
        },
      },
      {
        dimension: { zh: '典型风险控制', en: 'Risk Posture' },
        localFirst: {
          zh: '文件归属清晰、断网可审计、核心业务不依赖单一云端平台存续',
          en: 'Clear file ownership, offline auditability, zero lock-in to a single cloud vendor',
        },
        cloudResident: {
          zh: '严格最小权限 Token、预算与轮次熔断、禁止直接接触未脱敏核心账本',
          en: 'Least-privilege scoped tokens, budget & round fuses, isolated from raw core ledgers',
        },
      },
    ] as BoundaryRow[],
  },
  closing: {
    zh: '文中提到的独立验收协议 l2-verifier 与本地上下文系统 lifeos-starter 均已开源。如果你也在探索制造/外贸一线 AI Agent 落地、企业 FDE 实践，或对本地优先与云端常驻架构有不同经验，欢迎随时通过邮件或线下活动交流。',
    en: 'Both l2-verifier and lifeos-starter are open source on GitHub. If you are working on frontline AI Agent deployments, enterprise FDE engineering, or hybrid local-first/cloud-resident architectures, feel free to write or say hello in person.',
  },
} as const;
