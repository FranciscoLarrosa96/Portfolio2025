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

const BUYERS = 20;

@Component({
  selector: 'app-gatarsis-case',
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
  /** Índice de quien se queda con la última unidad; `null` antes de correr la simulación. */
  protected readonly winner = signal<number | null>(null);

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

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
    this.selected.set(next);
    this.tabs()[next].nativeElement.focus();
  }

  protected toggleRace(): void {
    this.winner.update((w) => (w === null ? Math.floor(Math.random() * BUYERS) : null));
  }
}
