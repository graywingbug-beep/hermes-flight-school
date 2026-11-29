# Hermes Flight School · 赫尔墨斯飞行学院

> 基于 Nous Research **Hermes Agent** 官方简体中文文档（252 页）制作的系统教程 + 离线交互学习网站。

[![Deploy GitHub Pages](https://github.com/graywingbug-beep/hermes-flight-school/actions/workflows/pages.yml/badge.svg)](https://github.com/graywingbug-beep/hermes-flight-school/actions/workflows/pages.yml)
[![GitHub Pages](https://img.shields.io/badge/Live-GitHub%20Pages-0e6570)](https://graywingbug-beep.github.io/hermes-flight-school/)
[![Release](https://img.shields.io/badge/Release-v1.0.0-d85b3e)](https://github.com/graywingbug-beep/hermes-flight-school/releases/tag/v1.0.0)
[![License: MIT](https://img.shields.io/badge/License-MIT-b3843c.svg)](LICENSE)

**在线访问：<https://graywingbug-beep.github.io/hermes-flight-school/>**

![交互学习网站首页](assets/preview-home.jpg)

## 这个项目是什么

它不是官方文档的翻译，也不是把 252 页内容简单拼在一起。它把官方文档重组为一条**可以学会**的路径：

- **教程**：12 章 + 5 个附录，从心智模型、安装、配置，到网关、自动化、MCP、部署与五个实战项目；
- **交互学习网站**：10 个任务、3 条航线、10 个实验室、24 个术语闪卡、15 题最终考核、XP 与徽章；
- **文档全景**：252 个官方页面按 11 个栏目索引，可搜索、可跳转；
- **完全离线**：网站是单文件 HTML，下载后双击即可使用，不需要服务器；学习进度只存本地浏览器。

> 本项目是个人学习化二次创作，**不代表 Nous Research 的官方背书或合作关系**。具体行为以官方文档和你安装的版本为准。

## 在线体验

| 入口 | 链接 |
|---|---|
| 交互学习网站 | <https://graywingbug-beep.github.io/hermes-flight-school/> |
| 教程阅读版 | <https://graywingbug-beep.github.io/hermes-flight-school/tutorial.html> |
| 教程 PDF | <https://graywingbug-beep.github.io/hermes-flight-school/hermes-agent-tutorial.pdf> |
| 文档全景 | <https://graywingbug-beep.github.io/hermes-flight-school/#/atlas> |
| Release 下载 | <https://github.com/graywingbug-beep/hermes-flight-school/releases/tag/v1.0.0> |

## 三条学习航线

| 航线 | 适合谁 | 时间 | 目标 |
|---|---|---|---|
| **探索者** | 零基础 | 60–90 分钟 | 安装、对话、会话恢复、文件地图 |
| **建造者** | 有基础 | 4–5 小时 | 记忆、安全、Skill、Cron、Telegram/Discord bot |
| **运营者** | 进阶 | 6–8 小时 | 扩展生态、Docker 部署、权限、备份与上线检查 |

## 十个任务

1. 认识你的 Agent
2. 安装与首航
3. 文件地图
4. 驾驶舱（会话与上下文）
5. 记忆与人格
6. 工具与安全
7. 技能与自动化
8. 消息网关
9. 扩展生态
10. 上线与实战

每课包含：航线简报、概念讲解、互动实验室、检查清单、2 道出口测验、官方出处。

### 十个实验室

系统剖面 · 航线规划器 · 文件分拣台 · 驾驶舱模拟器 · 记忆诊所 · 安全塔台 · 自动化控制台 · 登机口 · 扩展路由 · 发射前检查

![任务页与互动实验室](assets/preview-mission.jpg)

## 快速开始

### 直接看在线版

打开 <https://graywingbug-beep.github.io/hermes-flight-school/>，无需安装。

### 下载离线版

从 [Releases](https://github.com/graywingbug-beep/hermes-flight-school/releases/tag/v1.0.0) 下载：

- `hermes-flight-school.html` — 离线交互网站（单文件）
- `hermes-agent-tutorial.pdf` — 48 页教程
- `hermes-agent-learning-pack.zip` — 网站 + 教程 + 文档索引 + 源码完整包
- `hermes-agent-tutorial.html` / `.md` — 教程阅读版与源文件
- `hermes-agent-docs-atlas.md` — 252 页文档索引

离线版双击 HTML 即可打开；进度、徽章、错题只保存在当前浏览器 `localStorage`。

## 仓库结构

```text
.
├── docs/                         # GitHub Pages 站点（Actions 部署此目录）
│   ├── index.html                # 交互学习网站（单文件）
│   ├── tutorial.html             # 教程阅读版
│   ├── hermes-agent-tutorial.pdf # 48 页教程
│   └── .nojekyll
├── site/                         # 网站源码（可编辑）
│   ├── index.html
│   ├── styles.css
│   ├── data.js                   # 课程与实验室数据
│   ├── atlas.js                  # 252 页文档索引
│   └── app.js                    # 渲染与交互
├── tutorial/                     # 教程 Markdown / PDF / HTML
├── release/                      # Release 附件
├── assets/                       # README 预览图
├── build_site.py                 # site/ → 单文件 HTML
├── build_tutorial.py             # Markdown → 教程阅读版
└── .github/workflows/pages.yml   # GitHub Pages 自动部署
```

## 本地构建

```bash
python build_site.py       # 生成 hermes-flight-school.html
python build_tutorial.py   # 生成 Hermes-Agent-完全学习教程.html
```

需要 Python 3.10+；构建教程阅读版需要 `markdown-it-py`。

## 验证

- 10 个实验室全部通关测试通过；
- 最终考核 100 分、闪卡与文档搜索正常；
- 16 条路由在 390px 下无横向溢出；
- 全路由运行无 JavaScript 异常；
- 刷新后进度与主题保持；
- 教程 PDF 48 页，首页文本与排版已核对；
- 文档索引 252/252。

## 内容来源

- 官方文档：<https://hermes-agent.nousresearch.com/docs/zh-Hans/>
- 同步日期：2026-11-29
- 官方仓库：<https://github.com/NousResearch/hermes-agent>
- 252 页文档索引：[`tutorial/hermes-agent-docs-atlas.md`](tutorial/hermes-agent-docs-atlas.md)

## License

本项目代码与原创教程内容采用 MIT License；Hermes Agent 官方文档与项目版权归 Nous Research，按其 MIT License 使用。详见 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md)。
