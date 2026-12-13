import { ChangeDetectionStrategy, Component, input } from '@angular/core';

const shapes = {
  arrow: 'M3 12h18m-6-6 6 6-6 6',
  exchange: 'M3 8h18l-4-4M21 16H3l4 4',
  chat: 'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  bell: 'M6 10a6 6 0 0 1 12 0c0 5 2 5 2 7H4c0-2 2-2 2-7ZM10 20a2.4 2.4 0 0 0 4 0M12 2v2',
  cards: 'M3 7h14v13H3zM7 3h14v13M6 11h8M6 15h5',
  summary: 'M4 4h11M4 9h16M4 14h16M4 19h9',
  table: 'M3 4h18v16H3zM3 9h18M3 14.5h18M10 9v11',
  chart: 'M3 3v18h18M8 16v-5M13 16V5M18 16V8',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
  mail: 'M4 4.5h16A2 2 0 0 1 22 6.5v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM3 6l9 7 9-7',
  phone: 'M21 16.5V20a2 2 0 0 1-2 2C10 21 3 14 2 5a2 2 0 0 1 2-2h3.5l2.1 5-2.2 2.3a17 17 0 0 0 6.3 6.3l2.3-2.2Z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5.2 0a2.8 2.8 0 1 1-5.6 0 2.8 2.8 0 1 1 5.6 0Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  case: 'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-2 6v2m-4-2v2M2 12q10 4 20 0',
  layers: 'm12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  code: 'm6 7-5 5 5 5M18 7l5 5-5 5M15 3 9 21',
  cube: 'm12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M8 4.3l9 5.1',
  gauge: 'M2.8 18a10 10 0 1 1 18.4 0ZM12 14l5-6M5 12h1m1-4 .8.8M12 6v1',
  people: 'M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM16 3.3a4 4 0 0 1 0 7.5M22 21v-2a4 4 0 0 0-3.5-4',
  book: 'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15',
  screen: 'M4 3h16a2 2 0 0 1 2 2v11H2V5a2 2 0 0 1 2-2ZM8 21h8M12 16v5M2 7h20',
  data: 'M20 5c0 4-16 4-16 0s16-4 16 0Zm0 7c0 4-16 4-16 0M4 5v14c0 4 16 4 16 0V5',
  git: 'M6 3v12m0 0a3 3 0 1 1 0 6 3 3 0 1 1 0-6Zm12-6a3 3 0 1 1 0-6 3 3 0 1 1 0 6Zm0 0c0 6-3 9-9 9',
  api: 'M4 8v8m16-8v8M8 4h8M8 20h8M7 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM23 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM7 20a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM23 20a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
  plus: 'M12 4v16M4 12h16',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12h.01',
  linkedin: 'M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9.45h3V19ZM6.5 8.14a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 1 1 0 3.48ZM19.1 19h-2.98v-4.65c0-1.11-.02-2.54-1.55-2.54-1.56 0-1.8 1.22-1.8 2.46V19H9.8V9.45h2.85v1.3h.04a3.12 3.12 0 0 1 2.81-1.54c3.01 0 3.6 1.98 3.6 4.57Z',
  github: 'M12 .8a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.02 1.76 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11.1 11.1 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .8Z',
};

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: [`
    :host { display: inline-flex; flex: none; width: 1em; height: 1em; }
    svg { width: 100%; height: 100%; }
  `],
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
         stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @if (name() === 'github' || name() === 'linkedin') {
        <path [attr.d]="shapes[name()]" fill="currentColor" stroke="none" fill-rule="evenodd" />
      } @else {
        <path [attr.d]="shapes[name()]" />
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<keyof typeof shapes>();
  protected readonly shapes = shapes;
}
