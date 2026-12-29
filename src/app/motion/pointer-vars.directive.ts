import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Expone la posición del mouse respecto del centro del elemento en `--px` y `--py`, de -1 a 1.
 * El movimiento lo resuelve el CSS, sin pasar por la detección de cambios.
 */
@Directive({ selector: '[appPointerVars]' })
export class PointerVarsDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;

      let frame = 0;
      const move = (event: PointerEvent) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const box = el.getBoundingClientRect();
          if (box.bottom < 0 || box.top > innerHeight) return;
          const at = (point: number, start: number, size: number, range: number) =>
            Math.max(-1, Math.min(1, (point - start - size / 2) / range)).toFixed(3);
          el.style.setProperty('--px', at(event.clientX, box.left, box.width, innerWidth / 2));
          el.style.setProperty('--py', at(event.clientY, box.top, box.height, innerHeight / 2));
        });
      };
      addEventListener('pointermove', move, { passive: true });
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('pointermove', move);
      });
    });
  }
}
