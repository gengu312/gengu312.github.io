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
    zh: 'Grok Bot Meetup Ningbo · 工程笔记',
    en: 'Grok Bot Meetup Ningbo · Engineering Note',
  },
  readTime: {
    zh: '阅读约 6 分钟',
    en: '6 min read',
  },
  title: {
    zh: '从本地优先到云端常驻：把 AI Agent 放进制造与外贸一线的 3 条 Harness 原则',
    en: 'From Local-First to Cloud-Resident: 3 Harness Principles for Frontline AI Agents in Manufacturing & Trade',
  },
  summary: {
    zh: '做 Demo 比的是模型有多聪明；进到制造和外贸一线，大家更担心的是算错账、写乱库，出了问题没人兜底。以一张从询价到下单的报价单为线索，我想分享 3 条个人实践中的 Harness（工程护栏）原则——不管 Agent 跑在本地 Mac mini 还是云端常驻电脑，它们都适用。',
    en: 'Demos compete on how clever a model looks; frontline manufacturing and trade teams worry more about wrong numbers, messy records, and nobody catching the failure. Following one generic quote-to-order flow, here are three Harness (engineering guardrail) principles from my own practice — they apply whether the Agent runs on a local Mac mini or a 24/7 cloud computer.',
  },
  keyTakeaways: [
    {
      zh: '原则 01：报价里的算术与规则，交给确定性脚本',
      en: 'Principle 01: Hand quote arithmetic and rules to deterministic scripts',
    },
    {
      zh: '原则 02：转订单前先预览、再确认，信息不全就停（Fail-Closed）',
      en: 'Principle 02: Preview and confirm before turning a quote into an order; stop when unsure (Fail-Closed)',
    },
    {
      zh: '原则 03：干活的模型不验收自己；我的习惯是独立验收、两轮不过就交人',
      en: 'Principle 03: The builder should not grade its own work — my habit is independent review and a two-round stop',
    },
  ],
  introParagraphs: [
    {
      zh: '今天很多讨论都在聚焦云端常驻 Agent——给模型一台 7×24 小时在线的电脑，让它跨平台替人巡检、收发信息、自动执行任务。我本人长期是重度 Local-First 实践者，平时把个人上下文和核心脚本留在本地 Mac mini 节点上运行；而在宁波做制造与外贸方向的 AI Agent 落地时，我反复感受到一件和“本地还是云端”关系不大的事：',
      en: 'Much of today’s conversation centers on cloud-resident Agents — giving a model a 24/7 remote computer to monitor channels, coordinate workflows, and execute tasks autonomously. Personally, I have long been a Local-First builder running personal context and deterministic workflows on a local Mac mini. Yet working on AI Agent deployments for manufacturing and trade workflows in Ningbo, one thing keeps coming up regardless of where the Agent runs:',
    },
    {
      zh: '在展示间里做 Demo，比的是模型够不够聪明；但在工厂与外贸一线，大家更在意的往往不是“回答漂不漂亮”，而是——一张报价算错了单价，一份订单写错了数量，一封确认发给了不该发的人。省下来的时间，可能一次出错就抵消了。',
      en: 'In a demo room, teams compete on how impressive a model sounds. On a factory floor or an export desk, people care less about eloquence and more about concrete mistakes: a wrong unit price on a quote, a wrong quantity on an order, a confirmation sent to the wrong person. One such mistake can cancel out the time an Agent saved.',
    },
    {
      zh: '模型能力决定上限，而 Agent 能不能放心“上岗”，很大程度取决于包在模型外面的那层 Harness（工程护栏）。下面用一个泛化的例子串起来：客户发来一段询价，Agent 生成报价，客户确认后转成订单。围绕这条链路，是我目前觉得最有用的 3 条原则。',
      en: 'Model capability sets the ceiling; whether an Agent can be trusted on the job depends largely on the Harness wrapped around it. I will use one generic example throughout: a customer sends an inquiry, the Agent drafts a quote, and once confirmed it becomes an order. Along that flow, these are the three principles I currently find most useful.',
    },
  ],
  sections: [
    {
      id: 'rule-01',
      eyebrow: 'PRINCIPLE 01 / 03 · DETERMINISTIC CORE',
      heading: {
        zh: '原则一：报价里的算术与规则，交给确定性脚本',
        en: 'Principle 01: Hand Quote Arithmetic and Rules to Deterministic Scripts',
      },
      paragraphs: [
        {
          zh: '回到报价这个例子：一段询价里可能有数量、规格、币种和交期，生成报价时要做阶梯价、汇率换算、箱规与重量折算、字段完整性校验。这些步骤规则明确，答案只有对和错，差一个小数点就是实际损失。',
          en: 'Back to the quote example: an inquiry may include quantity, specs, currency, and delivery date. Producing the quote means tiered pricing, FX conversion, carton and weight calculations, and required-field checks. These steps have clear rules and a right answer — one decimal slip is a real loss.',
        },
        {
          zh: '把这些规则写进提示词、让大模型“心算”，会多耗 Token、拉高延迟，也更容易在上下文变长、多币种混排或表格列序变化时出错。我更倾向的分工是：大模型负责读懂询价、提取字段、拼成结构化参数；计算、查表与校验交给确定性脚本。',
          en: 'Putting those rules into a prompt and asking the model to do mental math costs tokens and latency, and becomes error-prone with long contexts, mixed currencies, or shifted table columns. The split I prefer: the LLM reads the inquiry, extracts fields, and builds structured parameters; calculation, lookup, and validation go to deterministic scripts.',
        },
      ],
      bullets: [
        {
          zh: '同样的输入得到同样的结果，可以像普通后端一样写单元测试；',
          en: 'Same input, same output — testable with ordinary unit and property tests;',
        },
        {
          zh: '计算这一步不消耗 Token，速度快，也不依赖模型“算对”；',
          en: 'The calculation step costs no tokens, runs fast, and does not depend on the model getting the math right;',
        },
        {
          zh: '换模型或升级模型时，报价规则本身不跟着漂移。',
          en: 'Swapping or upgrading the model does not move the pricing rules themselves.',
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
└──────────────────────────────┘  [ 不耗 Token · 可测试 · 可复现 ]`,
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
└────────────────────────────────────────┘  [ No Tokens · Testable · Reproducible ]`,
      },
      quote: {
        zh: '“模型理解模糊的需求，代码守住确定的账本。”',
        en: '“Let LLMs interpret the fuzzy world; let deterministic code guard the ledger.”',
      },
    },
    {
      id: 'rule-02',
      eyebrow: 'PRINCIPLE 02 / 03 · FAIL-CLOSED GATE',
      heading: {
        zh: '原则二：转订单前先预览、再确认，信息不全就停（Fail-Closed）',
        en: 'Principle 02: Preview and Confirm Before a Quote Becomes an Order — Stop When Unsure (Fail-Closed)',
      },
      paragraphs: [
        {
          zh: '报价被客户确认后，下一步是写入订单、对外发送确认。到了这一步，只在提示词里写“请谨慎核对，未经确认不要提交”是不够的——运行次数一多，总有边界情况会绕过软性约束。',
          en: 'Once the customer accepts the quote, the next step writes an order and sends a confirmation. At that point, a prompt saying “please double-check before submitting” is not enough — over enough runs, some edge case will slip past soft instructions.',
        },
        {
          zh: '我的做法是在代码层把写回拆成两步：第一步只生成订单预览和检查清单，没有任何副作用；第二步拿到人工确认（或校验通过的确认令牌）后才真正写入。遇到必填字段缺失、上游超时、数据冲突或语义不清时，默认停下来交给人（Fail-Closed），而不是猜着往下填。',
          en: 'My approach is to split the write into two code-enforced steps: step one only produces an order preview and checklist, with no side effects; step two writes only after human confirmation (or a validated approval token). On missing fields, upstream timeouts, conflicts, or ambiguity, the default is to stop and hand off to a person (Fail-Closed) rather than guess.',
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
        zh: '“宁可停下来等一等，也别悄悄写错一条数据。”',
        en: '“Better to pause for a moment than to silently write a wrong record.”',
      },
    },
    {
      id: 'rule-03',
      eyebrow: 'PRINCIPLE 03 / 03 · INDEPENDENT VERIFICATION',
      heading: {
        zh: '原则三：干活的模型不验收自己——我的独立验收与两轮停止习惯',
        en: 'Principle 03: The Builder Should Not Grade Its Own Work — My Habit of Independent Review and a Two-Round Stop',
      },
      paragraphs: [
        {
          zh: '不论是让 Agent 写业务代码，还是让它执行跨步骤自动化任务，最常见的两个坑恰恰处于光谱两端：一端是“同上下文自己验自己”，模型刚刚写完的推理路径还在上下文里，复查时天然偏向为自己辩护、草率放行；另一端是“无刹车片的自动修复循环”，一旦遇到环境问题或规格歧义，云端或后台任务半夜空转几十轮，既修不好又烧干额度。',
          en: 'Whether an Agent writes production code or runs multi-step automation, two failure modes sit at opposite extremes. On one end is same-context self-review: because the model’s own justification is still in context, it tends to rationalize its mistakes and rubber-stamp the output. On the other end is an unbounded auto-fix loop: when hitting an ambiguous requirement or flaky dependency, a background job spins overnight, burning tokens without converging.',
        },
        {
          zh: '比如让 Agent 改报价脚本的一条规则：改完自己说“已检查通过”，并不可靠。我把个人工作流里的验收习惯整理开源成了 l2-verifier，主要是三点（是经验做法，不是标准答案）：',
          en: 'Say an Agent changes a rule in the quoting script: its own “checked, looks good” is not reliable. I packaged the review habit from my personal workflow as an open-source skill, l2-verifier. It comes down to three points (a working habit, not a standard):',
        },
      ],
      bullets: [
        {
          zh: '先机器检查：类型检查、Lint、单测等 L1 检查先跑通，机器能判断的不交给模型讨论；',
          en: 'Machine checks first: L1 checks (types, lint, unit/contract tests) pass before anything else; what code can assert is not left to model debate;',
        },
        {
          zh: '干净上下文做 L2 验收：涉及核心交互、权限、资金或写回链路时，换一个不带开发过程记忆的独立 Verifier 来看（前端做真实浏览器探索测试，后端做只读 Diff 审查）；',
          en: 'Clean-context L2 review: for critical UI flows, auth, billing, or write paths, use an independent verifier without the builder’s history (exploratory browser testing or read-only diff review);',
        },
        {
          zh: '只拦 P0/P1，两轮停止：次要建议记录下来但不阻断；修到第 2 轮仍未通过，就停下来把证据交给人判断，避免自动修复一直空转。',
          en: 'Block only on P0/P1, stop after two rounds: minor notes are recorded but do not block; if round two still fails, stop and hand the evidence to a person rather than letting auto-fix spin.',
        },
      ],
      quote: {
        zh: '“别让选手兼裁判，也给自动修复留一个刹车。”',
        en: '“Don’t let the player referee the match, and give auto-fix loops a brake.”',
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
    zh: '文中提到的 l2-verifier 与 lifeos-starter 均已开源。以上都是个人实践中的经验，不同场景会有不同取舍；如果你对 Agent 工作流、工程护栏或本地优先与云端常驻的切分有不同经验，欢迎邮件或线下交流。',
    en: 'Both l2-verifier and lifeos-starter are open source. These are lessons from my own practice, and different settings call for different trade-offs. If you see Agent workflows, guardrails, or the local-first/cloud split differently, I would love to compare notes by email or in person.',
  },
} as const;
