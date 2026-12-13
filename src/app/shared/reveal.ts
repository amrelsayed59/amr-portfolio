import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element = inject(ElementRef<HTMLElement>).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          element.classList.add('awaiting-reveal');
          return;
        }
        element.classList.remove('awaiting-reveal');
        element.classList.add('revealed');
        observer.disconnect();
      }, { rootMargin: '0px 0px 36px' });
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
