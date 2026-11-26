/**
 * 客户端 i18n 逻辑
 * 语言优先级：URL ?lang= > localStorage > 浏览器语言 > 默认英文
 * 支持语言：en / zh / ja；其他浏览器语言一律回退英文
 */

import { dict, LANG_LABELS, SUPPORTED_LANGS, type Lang } from './ui';

const STORAGE_KEY = 'h101-lang';

function detectLang(): Lang {
  // 1. URL 参数（便于分享指定语言的链接）
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang && SUPPORTED_LANGS.includes(urlLang as Lang)) return urlLang as Lang;

  // 2. 用户上次选择
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED_LANGS.includes(saved as Lang)) return saved as Lang;

  // 3. 浏览器语言（只识别前缀，精确匹配支持列表，否则回退英文）
  const browser = (navigator.language || '').toLowerCase();
  for (const lang of SUPPORTED_LANGS) {
    if (browser === lang || browser.startsWith(lang + '-')) return lang;
  }

  // 4. 默认英文
  return 'en';
}

function applyLang(lang: Lang) {
  document.documentElement.lang = lang;
  localStorage.setItem(STORAGE_KEY, lang);

  // 替换所有 data-i18n 文本
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n!;
    const text = dict[lang][key];
    if (text) el.textContent = text;
  });

  // 替换 data-i18n-ph 占位符
  document.querySelectorAll<HTMLElement>('[data-i18n-ph]').forEach((el) => {
    const key = el.dataset.i18nPh!;
    const text = dict[lang][key];
    if (text) el.setAttribute('placeholder', text);
  });

  // 替换 data-desc（卡片说明的多语对象：scenario / usage）
  document.querySelectorAll<HTMLElement>('[data-desc]').forEach((el) => {
    try {
      const obj = JSON.parse(el.dataset.desc!);
      const text = obj[lang] || obj.en || obj.zh;
      if (text) el.textContent = text;
    } catch { /* 解析失败则保留默认文本 */ }
  });

  // 更新语言切换器激活态
  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const isActive = btn.dataset.langBtn === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // 话术卡：按当前语言高亮用户母语栏，其余保持可见（给医护看中文）
  document.querySelectorAll<HTMLElement>('.phrase').forEach((phrase) => {
    phrase.classList.toggle('is-user-lang', phrase.dataset.lang === lang);
  });

  // 卡片分级标签（tier badge）
  document.querySelectorAll<HTMLElement>('[data-tier]').forEach((card) => {
    const badge = card.querySelector<HTMLElement>('.badge');
    if (badge?.dataset.tierKey) {
      badge.textContent = dict[lang][badge.dataset.tierKey] || badge.textContent;
    }
  });

  // 派发事件，供反馈组件等模块监听
  document.dispatchEvent(new CustomEvent('h101:langchange', { detail: { lang } }));
}

export function initI18n() {
  let current = detectLang();
  applyLang(current);

  // 语言切换按钮
  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      current = btn.dataset.langBtn as Lang;
      applyLang(current);
      // 同步到 URL，便于分享指定语言的链接（不刷新页面）
      const url = new URL(location.href);
      url.searchParams.set('lang', current);
      history.replaceState(null, '', url);
    });
  });

  return { getLang: () => current };
}

export { LANG_LABELS };
