export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: (ContributionDay | null)[];
  monthLabel?: string;
}

export interface RepoLiveMeta {
  name: string;
  url: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  pushedAt: string;
  updatedShort: string;
  isFork: boolean;
}

export interface GitHubSnapshot {
  username: string;
  publicRepos: number;
  originalRepos: number;
  followers: number;
  totalContributionsLastYear: number;
  activeDaysLastYear: number;
  maxDailyContributions: number;
  currentStreak: number;
  weeks: ContributionWeek[];
  recentPulseRepos: RepoLiveMeta[];
  reposByName: Record<string, RepoLiveMeta>;
  syncedDate: string;
  isLive: boolean;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#e5a913',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#6b7280',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  Vue: '#41b883',
  Astro: '#ff5a03',
  HTML: '#e34c26',
  CSS: '#563d7c',
  AutoHotkey: '#5c95c4',
  ArkTS: '#0a59f7',
  Skill: '#ff4f17',
  Plugin: '#b07219',
  Code: '#8b93a6',
};

/** Domain-accurate fallback language tags when GitHub linguist returns null or demo HTML */
const REPO_LANGUAGE_HINTS: Record<string, string> = {
  'l2-verifier': 'Skill',
  'poteto-delusional': 'Skill',
  'workflow-replay-skills': 'Skill',
  'buy-research': 'Skill',
  'idea-plugin-chencontrast': 'Java',
  'heart-stars-journal': 'ArkTS',
};

const FALLBACK_REPOS: Array<{
  name: string;
  language: string;
  stars: number;
  pushedAt: string;
  description: string;
}> = [
  {
    name: 'video-director',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-12-17',
    description: '带本地自学习、分镜规划、渲染验收与可编辑 Remotion 样例的 AI 视频制作 Skill',
  },
  {
    name: 'MouseChord',
    language: 'C#',
    stars: 0,
    pushedAt: '2026-12-16',
    description: '轻量 macOS 菜单栏工具 · 中键双模式语音快捷键与按应用配置的侧键导航',
  },
  {
    name: 'lifeos-starter',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-12-14',
    description: '纯 Markdown 本地优先个人上下文操作系统（Telos + LLM Wiki + Exocortex + Bootstrap Skill）',
  },
  {
    name: 'l2-verifier',
    language: 'Skill',
    stars: 0,
    pushedAt: '2026-12-14',
    description: '分级独立验收通用 Agent Skill：浏览器 Fuzz + 异构 Diff 审查、P0/P1 阻断与硬 2 轮熔断',
  },
  {
    name: 'poteto-delusional',
    language: 'Skill',
    stars: 0,
    pushedAt: '2026-12-14',
    description: '高杠杆工程诊断与实证优先反偏见工程护栏 Agent Skill',
  },
  {
    name: 'workflow-replay-skills',
    language: 'Skill',
    stars: 0,
    pushedAt: '2026-12-13',
    description: '离线回看操作录屏、生成回归用例和可追溯会议决策图的中文 Agent Skills',
  },
  {
    name: 'magpie-agy-usage',
    language: 'JavaScript',
    stars: 0,
    pushedAt: '2026-12-12',
    description: '基于官方 agy usage --json 的轻量只读 Magpie 额度侧边栏插件',
  },
  {
    name: 'stashzero',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-12-12',
    description: '跨平台收藏夹 Inbox Zero 本地优先 CLI 与 AI Agent Skill（Obsidian / Markdown / Notion）',
  },
  {
    name: 'deepseek-live-caption',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-12-10',
    description: 'macOS 原生 CoreAudio Process Tap + 本地 MLX Qwen3-ASR + DeepSeek 实时双语字幕与隐身模式',
  },
  {
    name: 'uu-bridge',
    language: 'JavaScript',
    stars: 2,
    pushedAt: '2026-11-28',
    description: '面向网易 UU 远程的本地浏览器控制桥接与 MCP Server',
  },
  {
    name: 'uu-mac-paste',
    language: 'AutoHotkey',
    stars: 0,
    pushedAt: '2026-11-26',
    description: 'Win 控 Mac 场景下的跨端快捷键粘贴重映射工具',
  },
  {
    name: 'buy-research',
    language: 'Skill',
    stars: 1,
    pushedAt: '2026-11-26',
    description: '中文买前参数核对与到手价比价调研 Agent Skill',
  },
  {
    name: 'wheel-radar',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-11-24',
    description: '基于 Next.js + AI SDK 的独立开发者工具选型雷达',
  },
  {
    name: 'openchamber-cpa-quota',
    language: 'JavaScript',
    stars: 0,
    pushedAt: '2026-11-12',
    description: 'OpenChamber 接口配额监控与带保护确认的会话重置扩展',
  },
  {
    name: 'openclaw-quickconfig',
    language: 'JavaScript',
    stars: 0,
    pushedAt: '2026-02-07',
    description: 'OpenClaw 本地模型配置可视化切换管理面板',
  },
  {
    name: 'openclaw-status-dashboard',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-02-12',
    description: 'OpenClaw 本地运行状态与路由概览页',
  },
  {
    name: 'cross-cam-reid',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-10-21',
    description: '双物理摄像头跨区域目标重识别（YOLO + ReID）最小可行系统',
  },
  {
    name: 'rv1126b-edge-labs',
    language: 'C++',
    stars: 0,
    pushedAt: '2026-10-21',
    description: '正点原子 ATK-DLRV1126B 嵌入式 Linux / NPU 开发板实验记录',
  },
  {
    name: 'knowledge-cloud-3d',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-10-27',
    description: '基于 React + WebGL 的三维知识资料点云与问答引用可视化',
  },
  {
    name: 'vision-hud',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-11-24',
    description: '第一视角智能眼镜抬头显示（HUD）视觉与交互原型',
  },
  {
    name: 'heart-stars-journal',
    language: 'ArkTS',
    stars: 0,
    pushedAt: '2026-11-24',
    description: '心辰手记：基于 HarmonyOS Next 的治愈系情绪记录与自我探索应用',
  },
  {
    name: 'health-helper',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-02-11',
    description: '基于 React Native 的个人健康指标记录与报告 OCR 应用',
  },
  {
    name: 'shed-pet-care',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-08-06',
    description: '自托管的个人与家庭宠物照护计划及体重趋势记录工具',
  },
  {
    name: 'idea-plugin-chencontrast',
    language: 'Java',
    stars: 0,
    pushedAt: '2026-11-28',
    description: 'IntelliJ IDEA 中英文对照辅助插件源码',
  },
  {
    name: 'personal-tools-web',
    language: 'TypeScript',
    stars: 0,
    pushedAt: '2026-11-24',
    description: '在线个人实用小工具合集',
  },
  {
    name: 'mcu51-pulse-meter',
    language: 'C',
    stars: 0,
    pushedAt: '2026-11-28',
    description: '基于 51 单片机的脉搏心率计设计（C 源码 + Proteus 仿真 + PCB）',
  },
  {
    name: 'lottery-draw',
    language: 'Java',
    stars: 0,
    pushedAt: '2026-11-27',
    description: 'Spring Boot + Vue 多商户抽奖系统',
  },
  {
    name: 'doudian-merchant-web',
    language: 'Vue',
    stars: 0,
    pushedAt: '2026-10-01',
    description: 'Vue 3 + TypeScript 商户管理后台前端',
  },
  {
    name: 'win-desktop-tools',
    language: 'C#',
    stars: 0,
    pushedAt: '2026-11-24',
    description: 'C# Windows 屏幕旋转与桌面效率工具',
  },
  {
    name: 'excel-tools',
    language: 'Python',
    stars: 0,
    pushedAt: '2026-11-24',
    description: 'Python Excel 空格检测与模板批量填充工具',
  },
  {
    name: 'community-ai-class',
    language: 'HTML',
    stars: 0,
    pushedAt: '2026-07-31',
    description: '面向少儿的计算机与 AI 启蒙离线动画课件',
  },
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getLanguageColor(lang: string): string {
  return LANGUAGE_COLORS[lang] || LANGUAGE_COLORS.Code;
}

function formatShortDate(iso: string): string {
  if (!iso) return '';
  const clean = iso.slice(0, 10);
  const parts = clean.split('-');
  if (parts.length === 3) {
    return `${parts[0]}.${parts[1]}`;
  }
  return clean;
}

function buildFallbackContributions(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const totalDays = 365;
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    // Deterministic pseudo-random pattern matching realistic steady activity
    const seed = (i * 37 + d.getUTCDay() * 13 + d.getUTCMonth() * 7) % 29;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;
    if (seed > 24) {
      level = 4;
      count = 18 + (seed % 9);
    } else if (seed > 19) {
      level = 3;
      count = 10 + (seed % 7);
    } else if (seed > 12) {
      level = 2;
      count = 4 + (seed % 5);
    } else if (seed > 6) {
      level = 1;
      count = 1 + (seed % 3);
    }
    days.push({ date: iso, count, level });
  }
  return days;
}

function groupContributionsIntoWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionWeek[] = [];

  const firstDate = new Date(`${sorted[0].date}T00:00:00Z`);
  const firstDow = firstDate.getUTCDay(); // 0 = Sun
  let currentWeek: (ContributionDay | null)[] = Array.from({ length: firstDow }, () => null);

  for (const day of sorted) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push({ days: currentWeek });
  }

  // Keep most recent 53 weeks so desktop layout stays crisp
  const trimmed = weeks.length > 53 ? weeks.slice(weeks.length - 53) : weeks;

  let lastMonth = -1;
  trimmed.forEach((week, idx) => {
    const firstValid = week.days.find((d) => d !== null);
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
    if (monthIdx !== lastMonth) {
      // Avoid crowding at very first column if month changes on column 1
      if (idx === 0 || idx - trimmed.findIndex((w) => w.monthLabel !== undefined) >= 2 || lastMonth !== -1) {
        week.monthLabel = MONTH_NAMES[monthIdx];
      }
      lastMonth = monthIdx;
    }
  });

  // Clean up any adjacent month labels that sit < 3 columns apart
  let prevLabeledIdx = -99;
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i].monthLabel) {
      if (i - prevLabeledIdx < 3) {
        if (prevLabeledIdx === 0) {
          trimmed[prevLabeledIdx].monthLabel = undefined;
          prevLabeledIdx = i;
        } else {
          trimmed[i].monthLabel = undefined;
        }
      } else {
        prevLabeledIdx = i;
      }
    }
  }

  return trimmed;
}

function computeStats(days: ContributionDay[]) {
  let activeDays = 0;
  let maxDaily = 0;
  let sum = 0;
  for (const d of days) {
    sum += d.count;
    if (d.count > 0) activeDays++;
    if (d.count > maxDaily) maxDaily = d.count;
  }

  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      streak++;
    } else if (i === days.length - 1) {
      // Today might have 0 commits so far; check yesterday
      continue;
    } else {
      break;
    }
  }

  return { sum, activeDays, maxDaily, streak };
}

async function fetchJsonWithTimeout<T>(url: string, headers: Record<string, string>, timeoutMs = 6500): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

let cachedSnapshotPromise: Promise<GitHubSnapshot> | null = null;

export function getGitHubSnapshot(username = 'gengu312'): Promise<GitHubSnapshot> {
  if (!cachedSnapshotPromise) {
    cachedSnapshotPromise = loadGitHubSnapshot(username);
  }
  return cachedSnapshotPromise;
}

async function loadGitHubSnapshot(username: string): Promise<GitHubSnapshot> {
  const ghHeaders: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gengu312-portfolio-astro-build',
  };
  const nodeEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  const token = (import.meta.env && import.meta.env.GITHUB_TOKEN) || nodeEnv?.GITHUB_TOKEN;
  if (token) {
    ghHeaders.Authorization = `Bearer ${token}`;
  }

  const [userRes, reposRes, contribRes] = await Promise.all([
    fetchJsonWithTimeout<{
      public_repos?: number;
      followers?: number;
    }>(`https://api.github.com/users/${username}`, ghHeaders),
    fetchJsonWithTimeout<
      Array<{
        name: string;
        html_url: string;
        description: string | null;
        language: string | null;
        stargazers_count: number;
        pushed_at: string;
        fork: boolean;
      }>
    >(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, ghHeaders),
    fetchJsonWithTimeout<{
      total?: { lastYear?: number };
      contributions?: Array<{ date: string; count: number; level: number }>;
    }>(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      'User-Agent': 'gengu312-portfolio-astro-build',
    }),
  ]);

  // Seed map with fallback entries so every showcased repo always has rich metadata
  const reposByName: Record<string, RepoLiveMeta> = {};
  for (const item of FALLBACK_REPOS) {
    const lang = REPO_LANGUAGE_HINTS[item.name] || item.language || 'Code';
    reposByName[item.name] = {
      name: item.name,
      url: `https://github.com/${username}/${item.name}`,
      description: item.description,
      language: lang,
      languageColor: getLanguageColor(lang),
      stars: item.stars,
      pushedAt: item.pushedAt,
      updatedShort: formatShortDate(item.pushedAt),
      isFork: false,
    };
  }

  let originalReposCount = 38;
  const liveOriginalList: RepoLiveMeta[] = [];

  if (Array.isArray(reposRes) && reposRes.length > 0) {
    originalReposCount = reposRes.filter((r) => !r.fork).length;
    for (const r of reposRes) {
      const resolvedLang = REPO_LANGUAGE_HINTS[r.name] || r.language || reposByName[r.name]?.language || 'Code';
      const meta: RepoLiveMeta = {
        name: r.name,
        url: r.html_url || `https://github.com/${username}/${r.name}`,
        description: r.description || reposByName[r.name]?.description || '',
        language: resolvedLang,
        languageColor: getLanguageColor(resolvedLang),
        stars: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
        pushedAt: r.pushed_at ? r.pushed_at.slice(0, 10) : '',
        updatedShort: formatShortDate(r.pushed_at || ''),
        isFork: Boolean(r.fork),
      };
      reposByName[r.name] = meta;
      if (!r.fork) {
        liveOriginalList.push(meta);
      }
    }
  }

  const pulseSource =
    liveOriginalList.length > 0
      ? liveOriginalList
      : Object.values(reposByName).sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

  // Exclude profile meta repo `gengu312` so pulse highlights concrete code repositories
  const recentPulseRepos = pulseSource
    .filter((r) => r.name !== username && r.name !== `${username}.github.io`)
    .slice(0, 5);

  const rawDays: ContributionDay[] =
    contribRes?.contributions && contribRes.contributions.length > 0
      ? contribRes.contributions.map((c) => ({
          date: c.date,
          count: c.count,
          level: Math.max(0, Math.min(4, Number(c.level) || 0)) as 0 | 1 | 2 | 3 | 4,
        }))
      : buildFallbackContributions();

  const weeks = groupContributionsIntoWeeks(rawDays);
  const { sum, activeDays, maxDaily, streak } = computeStats(rawDays);
  const totalContributionsLastYear = contribRes?.total?.lastYear ?? (contribRes ? sum : 2878);

  const syncedDate = new Date().toISOString().slice(0, 10);
  const isLive = Boolean(userRes || (reposRes && reposRes.length) || contribRes?.contributions?.length);

  return {
    username,
    publicRepos: userRes?.public_repos ?? (Array.isArray(reposRes) ? reposRes.length : 40),
    originalRepos: originalReposCount,
    followers: userRes?.followers ?? 6,
    totalContributionsLastYear,
    activeDaysLastYear: activeDays,
    maxDailyContributions: maxDaily,
    currentStreak: streak,
    weeks,
    recentPulseRepos,
    reposByName,
    syncedDate,
    isLive,
  };
}
