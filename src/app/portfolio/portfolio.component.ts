import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactFormComponent } from '../contact/contact-form.component';
import { Content, Lang } from '../content/content.model';
import { EN } from '../content/en';
import { ES } from '../content/es';
import { LINKS } from '../content/links';
import { SeoService } from '../content/seo.service';
import { GatarsisCaseComponent } from '../gatarsis/gatarsis-case.component';
import { PointerVarsDirective } from '../motion/pointer-vars.directive';

const CONTENT: Record<Lang, Content> = { es: ES, en: EN };

@Component({
  selector: 'app-portfolio',
  imports: [RouterLink, GatarsisCaseComponent, ContactFormComponent, PointerVarsDirective],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioComponent {
  /** Llega desde `data.lang` de la ruta. */
  readonly lang = input<Lang>('es');

  protected readonly t = computed(() => CONTENT[this.lang()]);
  protected readonly home = computed(() => (this.lang() === 'es' ? '/' : '/en'));
  protected readonly otherLang = computed(() => (this.lang() === 'es' ? '/en' : '/'));
  protected readonly links = LINKS;
  protected readonly copied = signal(false);

  private readonly document = inject(DOCUMENT);

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.apply(this.lang(), this.t().meta));
  }

  protected toggleTheme(): void {
    const dark = this.document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* Sin almacenamiento, el tema vale solo para esta visita. */
    }
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      /* El email queda visible para copiarlo a mano. */
    }
  }
}
