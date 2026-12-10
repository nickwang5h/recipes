// The site's places. Four on every screen, in this order: 菜谱 (the home page, with cuisines, principles and
// search), 今天 (tonight's dishes, with the fridge and the week's menu behind it), 清单, 我的. Wide screens add
// 菜系 and 冰箱 to the header; phones keep the four as a bottom bar. `match` takes a page's path within its
// language (no /en prefix) and says whether that place is the current one.
import type { Both } from '../i18n';

export interface Place {
  /** Path for url(); '' is the home page. */
  path: string;
  label: Both<string>;
  match: RegExp;
}

export const NAV: Place[] = [
  { path: '', label: { zh: '菜谱', en: 'Recipes' }, match: /^\/((recipes|cuisines|principles|search)\/.*)?$/ },
  { path: 'today', label: { zh: '今天', en: 'Today' }, match: /^\/(today|menu|fridge)\// },
  { path: 'list', label: { zh: '清单', en: 'List' }, match: /^\/list\// },
  { path: 'mine', label: { zh: '我的', en: 'Saved' }, match: /^\/mine\// },
];

// In the header 菜系 and 冰箱 are their own places, so 菜谱 and 今天 no longer claim them.
export const HEAD: Place[] = [
  { ...NAV[0], match: /^\/((recipes|principles|search)\/.*)?$/ },
  { ...NAV[1], match: /^\/(today|menu)\// },
  { path: 'cuisines', label: { zh: '菜系', en: 'Cuisines' }, match: /^\/cuisines\// },
  { path: 'fridge', label: { zh: '冰箱', en: 'Fridge' }, match: /^\/fridge\// },
  NAV[2],
  NAV[3],
];

/** The place a page belongs to, by its label in Chinese. */
export const current = (places: Place[], path: string) => places.find((p) => p.match.test(path))?.label.zh;
