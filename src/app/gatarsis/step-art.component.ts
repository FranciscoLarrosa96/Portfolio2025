import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Dibujo de cada paso del pago. Quieto muestra el final de la acción; dentro de `.play`, la cuenta. */
@Component({
  selector: 'app-step-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './step-art.component.scss',
  template: `
    <svg viewBox="0 0 120 104" aria-hidden="true">
      <rect class="ground" width="120" height="104" rx="22" />
      @switch (step()) {
        @case (0) {
          <path class="shirt dark" d="M44 24 26 34l7 17 8-4v34h38V47l8 4 7-17-18-10c-4 8-28 8-32 0Z" />
          <g class="seal">
            <circle class="pink" cx="82" cy="74" r="15" />
            <path class="line-white" d="M77 73v-4a5 5 0 0 1 10 0v4" />
            <rect class="white" x="74.5" y="72" width="15" height="11" rx="2.5" />
          </g>
        }
        @case (1) {
          <rect class="dark" x="37" y="14" width="46" height="78" rx="9" />
          <rect class="white" x="42" y="22" width="36" height="58" rx="3" />
          <g class="card">
            <rect class="pink" x="48" y="38" width="50" height="32" rx="5" />
            <rect class="dark" x="48" y="45" width="50" height="6" />
            <rect class="white" x="54" y="58" width="16" height="4" rx="2" />
          </g>
        }
        @case (2) {
          <g class="bell">
            <path class="dark" d="M60 20c-15 0-23 11-23 25v14l-7 11h60l-7-11V45c0-14-8-25-23-25Z" />
            <circle class="dark" cx="60" cy="18" r="5" />
          </g>
          <path class="clapper dark" d="M51 74a9 9 0 0 0 18 0Z" />
          <g class="waves">
            <path class="line-pink" d="M24 30c-5 8-5 18 0 26" />
            <path class="line-pink" d="M96 30c5 8 5 18 0 26" />
          </g>
        }
        @case (3) {
          <path class="white" d="M32 16h48v74l-8-6-8 6-8-6-8 6-8-6-8 6Z" />
          <path class="line-dark" d="M42 32h28M42 44h28M42 56h16" />
          <g class="lens">
            <circle class="pink" cx="78" cy="62" r="18" />
            <path class="check line-white" pathLength="1" d="m69 62 7 7 12-13" />
            <path class="handle" d="m92 76 11 11" />
          </g>
        }
        @default {
          <path class="dark" d="M28 52h64v34a5 5 0 0 1-5 5H33a5 5 0 0 1-5-5Z" />
          <path class="white" d="M24 44h72v13H24Z" />
          <path
            class="heart pink"
            d="M60 50 43 33a11.5 11.5 0 0 1 17-16 11.5 11.5 0 0 1 17 16Z"
          />
          <path class="spark line-pink" d="M28 22l5 5M92 22l-5 5M22 36h7M98 36h-7" />
        }
      }
    </svg>
  `,
})
export class StepArtComponent {
  readonly step = input.required<number>();
}
