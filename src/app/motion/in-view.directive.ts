import { afterNextRender, DestroyRef, Directive, ElementRef, inject, output } from '@angular/core';

/** Avisa una sola vez, cuando buena parte del elemento ya está a la vista. */
@Directive({ selector: '[appInView]' })
export class InViewDirective {
  readonly appInView = output<void>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          this.appInView.emit();
        },
        { rootMargin: '0px 0px -30% 0px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
