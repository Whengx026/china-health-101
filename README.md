# 101 手册

面向在华 / 来华外国人的**免费、开源就医流程指南**。只讲流程，不做诊断。

> Helping foreigners navigate healthcare in China — free, open, and practical.

## 项目是什么

中国就医的很多规则——挂号、分诊、支付、保险直付、取药——对本地人是常识，对外国人是一片黑箱。101 手册把这些隐性规则翻译成**能照着做的步骤**和**可以直接出示给医护看的卡片**。

**我们不提供**诊断、用药剂量、治疗方案；这类需求引导至付费专业咨询。

完整设计见 [BRIEF.md](BRIEF.md)。

## 内容在哪

| 路径 | 用途 |
|---|---|
| `content/` | 内容源文件（Markdown，唯一信源） |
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

## 内容生产流程

话术卡是数据驱动的——`src/content/cards/` 下的每个 Markdown 文件自动生成一张卡片页和列表项。

- **新增卡片**：复制模板 → 填 frontmatter → `pnpm build` 即出页面
- **批量加语种**：改 `scripts/generate-cards.mjs` 后运行 `pnpm generate:cards`
- **改卡片外观**：编辑 `src/components/PhraseCard.astro`（所有卡片同步生效）

## 许可

[CC BY-NC-SA 4.0](LICENSE.md)——免费使用、署名、禁止商业性使用、衍生作品同协议。
