import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { portfolio } from './core/portfolio';

describe('Portfolio', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('provides a unique destination for every navigation item and CTA', async () => {
    const { root } = await render();
    expect(root.querySelectorAll('nav a[href^="#"]')).toHaveLength(portfolio.navigation.length);
    for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      expect(root.querySelectorAll(link.hash)).toHaveLength(1);
    }
  });

  it('closes the mobile menu on Escape and restores focus to the toggle', async () => {
    const { fixture, root } = await render();
    const toggle = root.querySelector<HTMLButtonElement>('button[aria-controls="main-nav"]')!;
    // jsdom does not evaluate the mobile media query that makes this button focusable.
    toggle.style.display = 'flex';
    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.matches(':focus')).toBe(true);
  });

  it('provides real contact links and all three Active Collections layers', async () => {
    const { root } = await render();
    const { linkedin, repositories, cv } = portfolio.personal;
    expect(root.querySelectorAll('a[href="' + linkedin + '"]')).toHaveLength(2);
    expect(root.querySelector('#projects a[href="' + repositories + '"]')).toBeTruthy();
    expect(root.querySelectorAll('header a[download][href="' + cv + '"]')).toHaveLength(2);
    expect(root.querySelector('#contact a[href="mailto:' + portfolio.personal.email + '"]')).toBeTruthy();
    expect(root.querySelector('#contact a[href="tel:+201029052960"]')).toBeTruthy();
    expect(root.querySelector('details summary')?.textContent).toContain('Active Collections');
    expect(root.querySelectorAll('details ol li')).toHaveLength(3);
  });
});
