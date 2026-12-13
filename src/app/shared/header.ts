import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject,
  signal, viewChild,
} from '@angular/core';
import { portfolio } from '../core/portfolio';
import { Icon } from './icon';
import { SocialLinks } from './social-links';

@Component({
  selector: 'app-header',
  imports: [Icon, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'dismiss()',
    '(document:click)': 'closeOutside($event)',
    '(focusout)': 'onFocusOut($event)',
  },
})
export class Header {
  protected readonly links = portfolio.navigation;
  protected readonly personal = portfolio.personal;
  protected readonly active = signal<string>('home');
  protected readonly open = signal(false);
  protected readonly menuLabel = computed(() => this.open() ? 'Close navigation' : 'Open navigation');
  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const sections = this.links.map(({ id }) => document.getElementById(id)!);
      const desktop = window.matchMedia('(min-width: 1051px)');
      const closeMenu = () => this.open.set(false);
      const track = () => {
        const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
        const line = Math.max(95, window.innerHeight * 0.29);
        const current = sections.filter(section => section.getBoundingClientRect().top <= line).at(-1);
        this.active.set(atEnd ? 'contact' : current?.id ?? 'home');
      };
      track();
      window.addEventListener('scroll', track, { passive: true });
      window.addEventListener('resize', track);
      desktop.addEventListener('change', closeMenu);
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', track);
        window.removeEventListener('resize', track);
        desktop.removeEventListener('change', closeMenu);
      });
    });
  }

  protected dismiss() {
    if (!this.open()) return;
    this.open.set(false);
    this.toggle().nativeElement.focus();
  }

  protected closeOutside(event: Event) {
    if (!this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  protected onFocusOut(event: FocusEvent) {
    if (event.relatedTarget && !this.host.nativeElement.contains(event.relatedTarget as Node)) {
      this.open.set(false);
    }
  }
}
