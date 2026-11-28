# gengu312.github.io

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/Docs-English-64748B?style=flat-square" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-2563EB?style=flat-square" alt="简体中文" /></a>
</p>

**GenGu (`@gengu312`)** 的个人主页与交互式开源作品集站点。

- **线上主页**：[https://gengu312.github.io](https://gengu312.github.io)
- **全屏演示模式（Slide Deck）**：[https://gengu312.github.io/?mode=deck](https://gengu312.github.io/?mode=deck)

## 核心特性与技术栈

- **Astro 5 + Tailwind CSS v4** 静态构建架构，支持构建期拉取最新 GitHub 仓库与贡献数据（带离线兜底与每日定时自动刷新）
- **双视图模式**：Editorial Bento 杂志网格视图（`/`）与全屏路演幻灯片视图（`/?mode=deck` 或按 `D` 键切换）
- **键盘与终端交互**：
  - `⌘K` / `Ctrl+K` — 全局命令面板与项目快速检索跳转
  - `/` — 内置交互式伪终端（支持 `help`、`ls`、`stats`、`open <repo>` 等命令）
  - `T` — 深色曜石（Dark）/ 浅色暖纸（Light）双主题切换
- **定制视觉组件**：6 组代表作专属矢量预览面板、原生 Canvas 60fps 三维技术星云卡片与 GitHub 贡献热力图脉搏面板

## 本地开发

```bash
npm install
npm run dev      # 启动本地开发服务器
npm run build    # 构建静态站点至 dist/
npm run preview  # 预览生产构建产物
```
