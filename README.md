# 101 手册

面向在华 / 来华外国人的**免费、开源就医流程指南**。只讲流程，不做诊断。

> Helping foreigners navigate healthcare in China — free, open, and practical.

## 项目是什么

中国就医的很多规则——挂号、分诊、支付、保险直付、取药——对本地人是常识，对外国人是一片黑箱。101 手册按**外国人真正卡住的问题**组织内容：先给可执行的解决方案，再用**可以直接出示给医护看的卡片**兜底。当前以英文主站为主，翻译不是第一优先级。

**我们不提供**诊断、用药剂量、治疗方案；这类需求引导至付费专业咨询。

完整设计见 [BRIEF.md](BRIEF.md)。

## 内容在哪

| 路径 | 用途 |
|---|---|
| `src/content/guides/` | 问题导向指南（唯一信源，站点主内容） |
| `src/content/cards/` | 话术卡（唯一信源） |
| `src/content/scenes/` | 场景页（沿用原有结构） |
| `content/` | 线下核对材料与模板（非站点内容） |
| `content/field-check/problems-20.md` | 外国患者 20 个真实问题的中文底稿（首页问题板块的信源） |
| `exports/` | 首页问题板块的中英对照 / 中文导出 HTML、一页摘要与可编辑 CSV（独立交付物，非站点页面） |
| `content/_template/` | 场景页与话术卡模板 |
| `BRIEF.md` | 项目设计文档 |
| `CONTRIBUTING.md` | 参与指南 |
| `LICENSE.md` | 许可与商业授权声明 |

## 怎么参与（不需要会 Git）

- **发现信息错了？** 提交一个 Issue，贴上来源和正确信息。
- **补充医院 / 保险信息？** 按 [Issue 模板](.github/ISSUE_TEMPLATE/info-update.md) 填表即可。
- **你是母语者？** 认领一个语种，帮我们校对翻译。
- **想认领城市？** 在 Issue 里说明，我们来协调避免重复。

会 Git 的话，直接 Fork → 按模板写内容 → PR。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 本地预览

需要 Node.js ≥ 18.20.8（推荐 22+）。

```bash
pnpm install
pnpm dev          # 开发服务器 http://localhost:4321
pnpm lint         # 内容源校验（frontmatter / 分级 / 语言）
pnpm build        # 构建静态站点到 dist/
pnpm preview      # 预览构建产物
```

## Fork 后发布到 GitHub Pages

Fork 本仓库后**不需要手改任何配置文件**：

1. 进入仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
2. 推送到 `master`（或 `main`）分支，`.github/workflows/deploy-pages.yml` 会自动校验内容、构建并发布。
3. workflow 会按 Fork 后的 owner / 仓库名自动注入 `BASE_PATH`、`SITE_URL`、`PUBLIC_REPO_URL`，
   因此 `https://<你的用户名>.github.io/<仓库名>/` 下的导航、样式、页脚与反馈入口都能正确工作。

`astro.config.mjs` 默认 `base: '/'`，保证 `pnpm dev` / `pnpm preview` 在根路径正常预览；
只有 CI 注入 `BASE_PATH` 时才切换到子路径。全站站内链接均用 `import.meta.env.BASE_URL` 拼接。

本地模拟子路径构建：

```bash
BASE_PATH=/china-health-101 SITE_URL=https://example.github.io pnpm build
```

> `pnpm-workspace.yaml` 同时保留 `allowBuilds`（pnpm 11/12）与 `onlyBuiltDependencies`（pnpm 10），
> 保证任意 pnpm 版本下全新 clone 执行 `pnpm install --frozen-lockfile` 都能通过。

## 内容生产流程

指南和话术卡都是数据驱动的：每个 Markdown 文件自动生成页面。

- **新增指南**：在 `src/content/guides/` 复制一篇现有指南 → 填 frontmatter（`order`、`cards` 引用卡片 ID）→ 保留四个固定章节 → `pnpm build` 即出页面
- **新增卡片**：复制模板 → 填 frontmatter → `pnpm build` 即出页面
- **批量加语种**：改 `scripts/generate-cards.mjs` 后运行 `pnpm generate:cards`
- **改卡片外观**：编辑 `src/components/PhraseCard.astro`（所有卡片同步生效）
- **校验**：`pnpm lint` 会检查必填字段、分级、order 重复、卡片引用和章节完整性

## 许可

[CC BY-NC-SA 4.0](LICENSE.md)——免费使用、署名、禁止商业性使用、衍生作品同协议。
