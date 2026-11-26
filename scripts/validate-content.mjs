/**
 * 内容校验脚本
 * 用途：在 CI 中检查所有内容源的 frontmatter 完整性、分级合法性、来源标注。
 * 运行：pnpm lint
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname;
const errors = [];
let checked = 0;

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (name.endsWith('.md')) files.push(full);
  }
  return files;
}

// ---- 校验话术卡 ----
const cardFiles = walk(join(ROOT, 'src/content/cards'));
const idPattern = /^[A-Z]{2}-\d{3}$/;
const seenIds = new Set();
const validTiers = ['green', 'yellow', 'red'];
const validLangs = ['zh', 'en', 'ja', 'ko', 'ru', 'ar', 'fr'];

for (const file of cardFiles) {
  checked++;
  const content = readFileSync(file, 'utf8');
  const rel = file.replace(ROOT, '');
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) { errors.push(`${rel}: 缺少 frontmatter`); continue; }
  const fm = fmMatch[1];

  const required = ['card_id', 'title', 'category', 'tier', 'verified_at', 'scenario', 'phrases'];
  for (const key of required) {
    if (!new RegExp(`^${key}:`, 'm').test(fm)) errors.push(`${rel}: 缺少必填字段 ${key}`);
  }

  const id = fm.match(/card_id:\s*"?([^"\n]+)"?/)?.[1];
  if (id && !idPattern.test(id)) errors.push(`${rel}: card_id 格式错误（应为 XX-000，实际 ${id}）`);
  if (id && seenIds.has(id)) errors.push(`${rel}: card_id 重复 ${id}`);
  if (id) seenIds.add(id);

  const tier = fm.match(/tier:\s*(\w+)/)?.[1];
  if (tier && !validTiers.includes(tier)) errors.push(`${rel}: 非法 tier ${tier}`);

  const langs = [...fm.matchAll(/lang:\s*(\w+)/g)].map((m) => m[1]);
  if (langs.length < 2) errors.push(`${rel}: 至少需要 2 种语言，实际 ${langs.length}`);
  for (const lang of langs) {
    if (!validLangs.includes(lang)) errors.push(`${rel}: 未支持的语言 ${lang}`);
  }
}

// ---- 校验场景页 ----
const sceneFiles = walk(join(ROOT, 'src/content/scenes'));
for (const file of sceneFiles) {
  checked++;
  const content = readFileSync(file, 'utf8');
  const rel = file.replace(ROOT, '');
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) { errors.push(`${rel}: 缺少 frontmatter`); continue; }
  const fm = fmMatch[1];
  const required = ['title', 'section', 'tier', 'verified_at', 'source'];
  for (const key of required) {
    if (!new RegExp(`^${key}:`, 'm').test(fm)) errors.push(`${rel}: 缺少必填字段 ${key}`);
  }
  const tier = fm.match(/tier:\s*(\w+)/)?.[1];
  if (tier && !validTiers.includes(tier)) errors.push(`${rel}: 非法 tier ${tier}`);
}

// ---- 结果 ----
console.log(`校验完成：${checked} 个内容文件，${cardFiles.length} 张话术卡，${sceneFiles.length} 个场景页`);

if (errors.length > 0) {
  console.error(`\n❌ 发现 ${errors.length} 个问题：`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
} else {
  console.log('✅ 所有内容源校验通过');
}
