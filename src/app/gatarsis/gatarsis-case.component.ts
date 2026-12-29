import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { Content } from '../content/content.model';
import { LINKS } from '../content/links';
import { InViewDirective } from '../motion/in-view.directive';
import { PointerVarsDirective } from '../motion/pointer-vars.directive';
import { StepArtComponent } from './step-art.component';

const BUYERS = 20;
const RACE_MS = 1100;

type Race = 'idle' | 'running' | 'done';

@Component({
  selector: 'app-gatarsis-case',
  imports: [InViewDirective, PointerVarsDirective, StepArtComponent],
  templateUrl: './gatarsis-case.component.html',
  styleUrl: './gatarsis-case.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GatarsisCaseComponent {
  readonly t = input.required<Content['gatarsis']>();
  readonly newTab = input.required<string>();

  protected readonly links = LINKS;
  protected readonly buyers = Array.from({ length: BUYERS }, (_, i) => i);
  protected readonly selected = signal(0);
  protected readonly area = computed(() => this.t().areas[this.selected()]);
  /** La primera captura no se anima; las siguientes, sí. */
  protected readonly swapped = signal(false);

  protected readonly race = signal<Race>('idle');
  /** Índice de quien se queda con la última unidad. */
  protected readonly winner = signal(-1);

  /** Cambia en cada reproducción, y así los dibujos de los pasos arrancan de cero. */
  protected readonly plays = signal(0);

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected select(index: number): void {
    if (index === this.selected()) return;
    this.swapped.set(true);
    this.selected.set(index);
  }

  /** Descarga las otras capturas antes de que hagan falta, para que el cambio no parpadee. */
  protected preload(): void {
    const mobile = matchMedia('(max-width: 620px)').matches;
    for (const { image } of this.t().areas) {
      new Image().src = mobile ? image.replace('.webp', '-movil.webp') : image;
    }
  }

  protected onTabKey(event: KeyboardEvent): void {
    const last = this.t().areas.length - 1;
    const current = this.selected();
    const target: Record<string, number> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    const next = target[event.key];
    if (next === undefined) return;

    event.preventDefault();
    this.select(next);
    this.tabs()[next].nativeElement.focus();
  }

  protected runRace(): void {
    if (this.race() === 'running') return;
    if (this.race() === 'done') {
      this.race.set('idle');
      return;
    }

    this.winner.set(Math.floor(Math.random() * BUYERS));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.race.set(calm ? 'done' : 'running');
    if (!calm) setTimeout(() => this.race.set('done'), RACE_MS);
  }
}
