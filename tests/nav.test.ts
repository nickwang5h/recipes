import { describe, expect, it } from 'vitest';
import { HEAD, NAV, current } from '../src/lib/nav';

describe('site navigation', () => {
  it('has four places in order: 菜谱 · 今天 · 清单 · 我的, the recipes at the home page', () => {
    expect(NAV.map((p) => p.label.zh)).toEqual(['菜谱', '今天', '清单', '我的']);
    expect(NAV.map((p) => p.path)).toEqual(['', 'today', 'list', 'mine']);
  });

  it('lights the tab a page belongs to', () => {
    const tab = (path: string) => current(NAV, path);
    for (const path of ['/', '/recipes/mapo-tofu/', '/cuisines/', '/cuisines/chinese/', '/principles/acid/', '/search/']) expect(tab(path)).toBe('菜谱');
    for (const path of ['/today/', '/menu/', '/fridge/']) expect(tab(path)).toBe('今天');
    expect(tab('/list/')).toBe('清单');
    expect(tab('/mine/')).toBe('我的');
    expect(tab('/offline/')).toBeUndefined();
  });

  it('gives 菜系 and 冰箱 their own place in the header', () => {
    const head = (path: string) => current(HEAD, path);
    expect(HEAD.map((p) => p.label.zh)).toEqual(['菜谱', '今天', '菜系', '冰箱', '清单', '我的']);
    expect(head('/')).toBe('菜谱');
    expect(head('/cuisines/chinese/')).toBe('菜系');
    expect(head('/fridge/')).toBe('冰箱');
    expect(head('/menu/')).toBe('今天');
  });
});
