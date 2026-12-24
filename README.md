# ORBIT / FOUR — YYC3-ORBIT-FOUR

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-ORBIT-FOUR/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-ORBIT-FOUR/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

ORBIT / FOUR 是一份韩语界面的宇宙主题 4 球开伦（carom）桌球套装概念设计研究页：全套 SVG 正交三视图桌球台图纸 + 四件装备卡（双星 Binary Stars / 星云 Nebula / 月球 Lunar / 轨道球杆 Vector Cue），点击卡片弹出原生 `<dialog>` 详情。React 19 + Vite 8，纯静态、零图片资源。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **正交桌球台图纸**（`src/TableViews.tsx`）：无袋 4 球开伦台的 TOP 平面图与 FRONT/SIDE 立面图，带 FIG 标注与金属渐变框架。
- **四件装备目录**（`src/App.tsx` pieces）：每件含编号、数量（4 BALLS / 1 CUE）、韩英双语名称与描述；配色区分（柠檬绿/紫/银白/石墨黑）。
- **程序化 SVG 产品图**（`ProductArt`）：径向辉光渐变、双星成对渲染、月球陨坑纹理、球杆环形装饰——全部内联 SVG 绘制。
- **原生对话框详情**：点击产品卡打开 `<dialog>`，含大图、标签、完整描述与键盘可达的关闭按钮。
- **概念版式**：页眉/页脚「CONCEPT EDITION 01」「CAROM DESIGN STUDY — 01」设计研究排版，`lang="ko"` 韩语文档。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 目录与详情"]
    B --> C["TableViews 三视图图纸"]
    B --> D["ProductArt 程序化 SVG"]
    B --> E["dialog 详情弹层"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），韩语标题「ORBIT / FOUR — 우주 테마 4구 당구 세트」 |
| `src/main.tsx` | React 19 入口 |
| `src/App.tsx` | 装备数据（pieces）、hero 区、收藏网格、dialog 详情 |
| `src/TableViews.tsx` | 桌球台正交三视图 SVG 图纸 |
| `src/index.css` | 版式与主题样式 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 静态设计研究页：无账号、无后端、无网络请求、无追踪。
- 全部视觉为组件内联 SVG，无外部资源加载。
- 详情弹层使用原生 `<dialog>`，键盘可关闭。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-orbit-four/README.md) · [架构说明](./docs/yyc3-orbit-four/yyc3-orbit-four-架构说明.md) · [快速开始与构建测试](./docs/yyc3-orbit-four/yyc3-orbit-four-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-orbit-four/yyc3-orbit-four-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

ORBIT / FOUR is a Korean-language concept design study for a cosmic-themed 4-ball carom billiard set: full SVG orthographic table drawings (three views) plus four equipment cards (Binary Stars twin balls / Nebula gas planet / Lunar moon / Vector Cue), with native `<dialog>` detail popups. React 19 + Vite 8, fully static, zero image assets. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Orthographic table sheet** (`src/TableViews.tsx`): TOP plan and FRONT/SIDE elevations of a pocketless 4-ball carom table, with FIG captions and metallic-gradient frames.
- **Four-piece collection** (`src/App.tsx` pieces): each with a number, quantity (4 BALLS / 1 CUE), Korean-English names and descriptions; color-coded (lime/violet/silver/graphite).
- **Procedural SVG product art** (`ProductArt`): radial glow gradients, paired twin-star rendering, lunar crater texture and cue ring ornaments — all drawn inline.
- **Native dialog details**: product cards open a `<dialog>` with large art, labels, full description and a keyboard-accessible close button.
- **Concept edition layout**: "CONCEPT EDITION 01" / "CAROM DESIGN STUDY — 01" typographic framing on a `lang="ko"` document.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx collection & detail"]
    B --> C["TableViews orthographic sheet"]
    B --> D["ProductArt procedural SVG"]
    B --> E["dialog detail overlay"]
```

### Security / Privacy

- Static design study page: no accounts, no backend, no network requests, no tracking.
- All visuals are inline component SVG — no external assets are loaded.
- Detail popups use the native `<dialog>` element, closable by keyboard.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
