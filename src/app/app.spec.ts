import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { portfolio, yearsOfExperience } from './core/portfolio';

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

  it('offers the same CV in the hero and mobile menu and keeps both hero shortcuts', async () => {
    const { root } = await render();
    const download = `a[download][href="${portfolio.personal.cv}"]`;
    expect(root.querySelector(`#home ${download}.primary`)?.textContent).toContain('Download CV');
    expect(root.querySelector(`header nav ${download}`)).toBeTruthy();
    expect(root.querySelector('#home a[href="#contact"]')).toBeTruthy();
    expect(root.querySelector('#home a[href="#projects"]')).toBeTruthy();
  });

  it('links to both profiles and email in the header, contact section and footer', async () => {
    const { root } = await render();
    const { linkedin, github, repositories, email } = portfolio.personal;
    for (const section of ['header', '#contact', 'footer']) {
      for (const url of [linkedin, github]) {
        const link = root.querySelector<HTMLAnchorElement>(`${section} a[href="${url}"]`)!;
        expect(link.target).toBe('_blank');
        expect(link.relList.contains('noopener')).toBe(true);
        expect(link.relList.contains('noreferrer')).toBe(true);
        expect(link.getAttribute('aria-label') || link.textContent.trim()).toBeTruthy();
      }
      expect(root.querySelector(`${section} a[href="mailto:${email}"]`)).toBeTruthy();
    }
    expect(root.querySelector(`#projects a[href="${repositories}"]`)).toBeTruthy();
    expect(root.querySelector('#contact a[href="tel:+201029052960"]')).toBeTruthy();
  });

  it('counts elapsed career years from May 2018 without adding overlapping roles', () => {
    expect(yearsOfExperience(new Date('2022-08-01'))).toBe(4);
    expect(yearsOfExperience(new Date('2023-03-01'))).toBe(4);
    expect(yearsOfExperience(new Date('2026-04-30'))).toBe(7);
    expect(yearsOfExperience(new Date('2026-05-01'))).toBe(8);
    expect(portfolio.personal.description).toContain(`${portfolio.stats[0].value} years`);
  });

  it('keeps concurrent part-time roles outside the four-job primary timeline', async () => {
    const { root } = await render();
    const jobs = [...root.querySelectorAll('#experience .timeline .job')];
    expect(jobs.map(job => job.querySelector('.company')?.textContent.trim())).toEqual([
      'RealSoft Advanced Applications', 'Micro Engineering (METI)', 'Safa Soft Technology', 'Otex Technology',
    ]);
    const dates = [
      'February 2023 – Present', 'May 2021 – February 2023',
      'August 2019 – May 2021', 'May 2018 – August 2019',
    ];
    jobs.forEach((job, i) => expect(job.querySelector('.when')?.textContent).toContain(dates[i]));

    const section = root.querySelector('#experience .part-time')!;
    expect(section.textContent).toContain('T2 overlapped first with Malaeb and then with eVision');
    const cards = [...section.querySelectorAll('article')];
    const roles = [
      ['eVision – Digital Financial Systems', 'Senior Frontend Engineer', 'October 2022 – September 2023', 'Egypt · Remote', 'https://www.evision360.com/'],
      ['T2', 'Senior Frontend Developer', 'July 2022 – June 2023', 'Saudi Arabia · Remote', 'https://t2.sa/'],
      ['Malaeb', 'Frontend Developer', 'October 2021 – September 2022', 'Bahrain · Remote', 'https://malaebapp.com/'],
    ];
    expect(cards).toHaveLength(roles.length);
    cards.forEach((card, i) => {
      const [company, role, dates, location, website] = roles[i];
      expect(card.querySelector('h4')?.textContent).toBe(role);
      expect(card.querySelector('.badge')?.textContent).toBe('Part-time');
      expect(card.textContent).toContain(dates);
      expect(card.textContent).toContain(location);
      const link = card.querySelector('a')!;
      expect(link.textContent.trim()).toBe(company);
      expect(link.href).toBe(website);
      expect(link.target).toBe('_blank');
      expect(link.relList.contains('noopener') && link.relList.contains('noreferrer')).toBe(true);
    });
    expect(cards[0].querySelector('p')?.textContent).toBe(portfolio.partTimeExperiences[0].description);
    expect(cards[0].querySelector('.tags')).toBeNull();
    expect(Array.from(cards[1].querySelectorAll('.tags li'), tag => tag.textContent)).toEqual(['Angular', 'TypeScript']);
    expect(cards[2].querySelector('.tags')).toBeNull();
  });

  it('keeps the Real Data Flow impact cards separate from Sawtak', async () => {
    const { root } = await render();
    const impact = root.querySelector('#experience .impact')!;
    expect(impact.closest('.job')?.querySelector('.company')?.textContent).toContain('RealSoft');
    expect(impact.textContent).toContain('Real Data Flow');
    expect(impact.textContent).not.toContain('Sawtak');
    const cards = [...impact.querySelectorAll('article')];
    expect(cards).toHaveLength(4);
    const queryPro = cards.find((card) => card.textContent.includes('QueryPro'));
    expect(queryPro).toBeDefined();
    expect(queryPro?.textContent).not.toContain('Active Collections');
    expect(impact.textContent).toContain('Active Collections');
  });

  it('presents two independent case studies under Real Data Flow', async () => {
    const { root } = await render();
    const project = root.querySelector('#work-1')!;
    expect(project.querySelector('h3')?.textContent).toContain('Real Data Flow');
    expect(project.querySelector('.details')?.textContent).toMatch(/DataPortal.*QueryPro/s);
    const studies = project.querySelectorAll('details');
    expect(studies).toHaveLength(2);
    const titles = ['Active Collections', 'QueryPro Server-Driven UI'];
    for (const [index, study] of studies.entries()) {
      const summary = study.querySelector('summary')!;
      expect(summary.textContent).toContain(titles[index]);
      expect(study.querySelectorAll('ol > li')).toHaveLength(3);
      summary.click();
    }
    expect([...studies].every((study) => study.open)).toBe(true);
  });

  it('switches between Active Collections and QueryPro without mixing their flows', async () => {
    const { fixture, root } = await render();
    const diagram = root.querySelector('#work-1 app-architecture')!;
    const [collections, queryPro] = diagram.querySelectorAll<HTMLButtonElement>('button[aria-pressed]');
    const exchange = diagram.querySelector<HTMLElement>('[data-flow="exchange"]')!;
    const panel = diagram.querySelector<HTMLElement>('[data-flow="querypro"]')!;

    expect(collections.textContent).toContain('Active Collections');
    expect(collections.getAttribute('aria-pressed')).toBe('true');
    expect(exchange.hidden).toBe(false);
    expect(panel.hidden).toBe(true);
    const titles = Array.from(exchange.querySelectorAll('.node strong'), (node) =>
      node.textContent.trim(),
    );
    expect(titles).toEqual(['Angular application', 'Node.js & NestJS', 'PostgreSQL']);

    expect(queryPro.textContent).toContain('QueryPro');
    queryPro.click();
    await fixture.whenStable();
    expect(collections.getAttribute('aria-pressed')).toBe('false');
    expect(queryPro.getAttribute('aria-pressed')).toBe('true');
    expect(exchange.hidden).toBe(true);
    expect(panel.hidden).toBe(false);
    expect(panel.querySelectorAll('app-querypro-flow')).toHaveLength(1);
    for (const label of [
      'Chatbot API', 'Structured UI Response', 'QueryPro Angular Component',
      'Response Processing', 'Presentation State', 'Conditional Rendering',
      'Predefined Reusable Angular Views',
    ]) {
      expect(panel.textContent).toContain(label);
    }
    const views = panel.querySelectorAll('app-querypro-flow ul.views > li');
    expect(Array.from(views, (view) => view.textContent.trim())).toEqual([
      'Resource Cards', 'Leaflet Maps', 'Summary', 'Data Tables', 'Charts',
    ]);
  });

  it('presents Pivot Engine independently with a labelled example and an expandable review', async () => {
    const { fixture, root } = await render();
    const project = root.querySelector('#work-2')!;
    expect(project.querySelector('h3')?.textContent).toBe('Pivot Engine');
    expect(project.querySelector('iframe, a, img')).toBeNull();
    expect(project.querySelector('figcaption')?.textContent).toContain('Synthetic example');
    const rows = [...project.querySelectorAll('table tr')].slice(1);
    const values = rows.map(row => [...row.querySelectorAll('td')].map(cell => Number(cell.textContent)));
    const [a, b, total] = values;
    expect(total[0]).toBe(a[0] + b[0]);
    expect(total[1]).toBe(a[1] + b[1]);
    for (const [count, sum, mean] of values) expect(mean).toBe(sum / count);
    const study = project.querySelector<HTMLDetailsElement>('details')!;
    const summary = study.querySelector('summary')!;
    expect(study.open).toBe(false);
    summary.click();
    await fixture.whenStable();
    expect(study.open).toBe(true);
    expect(study.textContent).toContain('Beyond Vibe Coding');
    expect(study.querySelectorAll('.milestones li')).toHaveLength(3);
    summary.click();
    expect(study.open).toBe(false);
  });

  it('distinguishes the AI review workflow from the two Pivot Engine execution paths', async () => {
    const { fixture, root } = await render();
    const diagram = root.querySelector('#work-2 app-architecture')!;
    const [workflow, architecture] = diagram.querySelectorAll<HTMLButtonElement>('button');
    const steps = diagram.querySelector<HTMLElement>('[data-flow="workflow"]')!;
    const pivot = diagram.querySelector<HTMLElement>('[data-flow="pivot"]')!;
    expect(steps.hidden).toBe(false);
    expect(pivot.hidden).toBe(true);
    expect(steps.textContent).toMatch(/Owner.*Codex.*Claude.*Owner/s);
    architecture.click();
    await fixture.whenStable();
    expect(steps.hidden).toBe(true);
    expect(architecture.getAttribute('aria-pressed')).toBe('true');
    expect(pivot.hidden).toBe(false);
    const [local, remote] = pivot.querySelectorAll('.modes ol');
    expect(local.textContent).toMatch(/Pivot Viewer.*Client Session Engine.*TypeScript Pivot Kernel.*Grid Adapter/s);
    expect(local.textContent).not.toContain('PB03');
    expect(remote.textContent).toMatch(/PB03.*Query service.*aggregates.*PB03 response checks/s);
    expect(remote.textContent).not.toContain('Angular');
    expect(root.querySelector<HTMLElement>('[data-flow="exchange"]')?.hidden).toBe(false);
    workflow.click();
    await fixture.whenStable();
    expect(workflow.getAttribute('aria-pressed')).toBe('true');
    expect(pivot.hidden).toBe(true);
  });

  it('shows Sawtak’s messaging architecture as a single real-time flow', async () => {
    const { root } = await render();
    const diagram = root.querySelector('#work-0 app-architecture')!;
    expect(diagram.querySelectorAll('[data-flow]')).toHaveLength(1);
    expect(diagram.querySelector('button[aria-pressed]')).toBeNull();
    const panel = diagram.querySelector<HTMLElement>('[data-flow="realtime"]')!;
    expect(panel.hidden).toBe(false);
    const flow = panel.querySelector('app-messaging-flow')!;
    for (const label of [
      'Angular frontend', 'Inbox Component', 'Header and Notifications',
      'Centralized Socket Service', 'RxJS Subjects', 'Observables', 'REST API Integration',
      'NestJS Socket.IO Gateway', 'Chat APIs', 'Notification APIs',
    ]) {
      expect(flow.textContent).toContain(label);
    }
  });

  it('expands the Sawtak case study and switches between open and closed conversations', async () => {
    const { fixture, root } = await render();
    const study = root.querySelector<HTMLDetailsElement>('#work-0 details')!;
    const summary = study.querySelector('summary')!;
    expect(summary.textContent).toContain('Real-Time Messaging & Event-Driven Frontend Architecture');
    expect(study.open).toBe(false);
    summary.click();
    await fixture.whenStable();
    expect(study.open).toBe(true);

    const lifecycle = study.querySelector('app-message-lifecycle')!;
    const buttons = [...lifecycle.querySelectorAll<HTMLButtonElement>('button[aria-pressed]')];
    const lists = [...lifecycle.querySelectorAll('ol')];
    expect(buttons.map((button) => button.textContent.trim())).toEqual([
      'Conversation open', 'Conversation closed',
    ]);
    expect(lists.map((list) => list.querySelectorAll('li').length)).toEqual([6, 4]);
    const expectSelected = (selected: number) => {
      buttons.forEach((button, i) => {
        expect(button.getAttribute('aria-pressed')).toBe(String(i === selected));
        expect(lists[i].hidden).toBe(i !== selected);
      });
    };

    expectSelected(0);
    expect(lists[0].textContent).toContain('RxJS');
    expect(lists[0].textContent).toMatch(/conversation ID/i);
    expect(lists[0].textContent).toContain('REST');
    buttons[1].click();
    await fixture.whenStable();
    expectSelected(1);
    expect(lists[1].textContent).toMatch(/unread/i);
    expect(lists[1].textContent).toMatch(/active conversation/i);
    buttons[0].click();
    await fixture.whenStable();
    expectSelected(0);
  });
});
