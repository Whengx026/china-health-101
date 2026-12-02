/**
 * 内容校验脚本
 * 校验话术卡、场景页、问题指南的 frontmatter 完整性、分级合法性与引用关系。
 * 运行：pnpm lint
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname;
const errors = [];
let checked = 0;

function walk(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (name.endsWith('.md')) files.push(full);
  }
  return files;
}

function frontmatterOf(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  return match ? match[1] : null;
}

function requireKeys(fm, keys, rel) {
  for (const key of keys) {
    if (!new RegExp(`^${key}:`, 'm').test(fm)) errors.push(`${rel}: 缺少必填字段 ${key}`);
  }
}

const validTiers = ['green', 'yellow', 'red'];
const validLangs = ['zh', 'en', 'ja', 'ko', 'ru', 'ar', 'fr'];
const cardFiles = walk(join(ROOT, 'src/content/cards'));
const sceneFiles = walk(join(ROOT, 'src/content/scenes'));
const guideFiles = walk(join(ROOT, 'src/content/guides'));

// ---- 话术卡 ----
const idPattern = /^[A-Z]{2}-\d{3}$/;
const seenIds = new Set();

for (const file of cardFiles) {
  checked++;
  const content = readFileSync(file, 'utf8');
  const rel = file.replace(ROOT, '');
  const fm = frontmatterOf(content);
  if (!fm) { errors.push(`${rel}: 缺少 frontmatter`); continue; }

  requireKeys(fm, ['card_id', 'title', 'category', 'tier', 'verified_at', 'scenario', 'phrases'], rel);

  const id = fm.match(/card_id:\s*"?([^"\n]+)"?/)?.[1];
  if (id && !idPattern.test(id)) errors.push(`${rel}: card_id 格式错误（应为 XX-000，实际 ${id}）`);
  if (id && seenIds.has(id)) errors.push(`${rel}: card_id 重复 ${id}`);
  if (id) seenIds.add(id);

  const tier = fm.match(/tier:\s*(\w+)/)?.[1];
  if (tier && !validTiers.includes(tier)) errors.push(`${rel}: 非法 tier ${tier}`);
  if (tier === 'yellow' && !/^review_note:/m.test(fm)) {
    errors.push(`${rel}: 黄灯卡必须写明 review_note（医疗负责人待确认的问题）`);
  }

  const langs = [...fm.matchAll(/lang:\s*(\w+)/g)].map((m) => m[1]);
  if (langs.length < 2) errors.push(`${rel}: 至少需要 2 种语言，实际 ${langs.length}`);
  for (const lang of langs) {
    if (!validLangs.includes(lang)) errors.push(`${rel}: 未支持的语言 ${lang}`);
  }
}

// ---- 场景页 ----
for (const file of sceneFiles) {
  checked++;
  const content = readFileSync(file, 'utf8');
  const rel = file.replace(ROOT, '');
  const fm = frontmatterOf(content);
  if (!fm) { errors.push(`${rel}: 缺少 frontmatter`); continue; }

  requireKeys(fm, ['title', 'section', 'tier', 'verified_at', 'source'], rel);
  const tier = fm.match(/tier:\s*(\w+)/)?.[1];
  if (tier && !validTiers.includes(tier)) errors.push(`${rel}: 非法 tier ${tier}`);
}

// ---- 问题指南 ----
const requiredHeadings = ['## What to do', '## What to bring', '## Common traps', '## If you are still stuck'];
const orders = new Set();

for (const file of guideFiles) {
  checked++;
  const content = readFileSync(file, 'utf8');
  const rel = file.replace(ROOT, '');
  const fm = frontmatterOf(content);
  if (!fm) { errors.push(`${rel}: 缺少 frontmatter`); continue; }

  requireKeys(
    fm,
    ['title', 'category', 'urgency', 'summary', 'quick_answer', 'order', 'tier', 'verified_at', 'source', 'cards'],
    rel,
  );

  const tier = fm.match(/tier:\s*(\w+)/)?.[1];
  if (tier && !validTiers.includes(tier)) errors.push(`${rel}: 非法 tier ${tier}`);

  const order = Number(fm.match(/order:\s*(\d+)/)?.[1]);
  if (!Number.isFinite(order)) errors.push(`${rel}: order 必须是数字`);
  else if (orders.has(order)) errors.push(`${rel}: order ${order} 重复`);
  else orders.add(order);

  for (const heading of requiredHeadings) {
    if (!content.includes(heading)) errors.push(`${rel}: 缺少章节 ${heading}`);
  }

  const cardsLine = fm.match(/^cards:\s*\[(.*)\]/m)?.[1] || '';
  const referenced = [...cardsLine.matchAll(/"([A-Z]{2}-\d{3})"/g)].map((m) => m[1]);
  for (const id of referenced) {
    if (!seenIds.has(id)) errors.push(`${rel}: 引用了不存在的卡片 ${id}`);
  }
}

// ---- 结果 ----
console.log(
  `校验完成：${checked} 个内容文件（${cardFiles.length} 张话术卡 / ${sceneFiles.length} 个场景页 / ${guideFiles.length} 篇指南）`,
);

if (errors.length > 0) {
  console.error(`\n❌ 发现 ${errors.length} 个问题：`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
} else {
  console.log('✅ 所有内容源校验通过');
}
