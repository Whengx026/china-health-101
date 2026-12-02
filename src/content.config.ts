import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tierSchema = z.enum(['green', 'yellow', 'red']);
const citySchema = z.enum(['all', 'guangzhou', 'hangzhou', 'shanghai', 'shenzhen', 'beijing']);
const categorySchema = z.enum(['emergency', 'registration', 'payment', 'pharmacy', 'consultation']);

// 话术卡集合：数据驱动，一份内容生成卡片页 + 列表页
const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: z.object({
    card_id: z.string().regex(/^[A-Z]{2}-\d{3}$/, 'card_id 格式应为 XX-000'),
    title: z.string(),
    category: categorySchema,
    tier: tierSchema,
    city: z.array(citySchema).default(['all']),
    verified_at: z.coerce.date(),
    // scenario/usage 是给使用者看的说明，按界面语言渲染
    scenario: z.object({
      zh: z.string(),
      en: z.string(),
      ja: z.string(),
    }),
    usage: z.object({
      zh: z.string(),
      en: z.string(),
      ja: z.string(),
    }),
    phrases: z.array(z.object({
      lang: z.string(),      // zh, en, ja, ko, ru, ar, fr
      flag: z.string(),      // 🇨🇳 等
      label: z.string(),     // 中文 / English / 日本語
      text: z.string(),      // 话术内容
    })).min(2, '至少提供两种语言'),
    pronunciation: z.string().optional(),
    medical_reviewed: z.boolean().default(false),
    // 黄灯卡：医疗负责人需要逐条确认的问题（内部元数据，不对用户展示）
    review_note: z.string().optional(),
  }),
});

// 场景页集合
const scenes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/scenes' }),
  schema: z.object({
    title: z.string(),
    section: z.enum(['01', '02', '03', '04']),
    tier: tierSchema,
    city: z.array(citySchema).default(['all']),
    lang: z.string().default('en'),
    verified_at: z.coerce.date(),
    source: z.string(),
  }),
});

// 问题导向指南：用户带着一个具体困难进来，拿到可执行的解决方案
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['urgent', 'care', 'admin', 'money', 'followup']),
    urgency: z.enum(['now', 'soon', 'anytime']).default('anytime'),
    summary: z.string(),
    quick_answer: z.string(),
    order: z.number(),
    tier: tierSchema.default('green'),
    city: z.array(citySchema).default(['all']),
    verified_at: z.coerce.date(),
    source: z.string(),
    // 关联的卡片 ID（大写，如 ER-001），页面侧栏按此顺序渲染
    cards: z.array(z.string()).default([]),
  }),
});

export const collections = { cards, scenes, guides };
