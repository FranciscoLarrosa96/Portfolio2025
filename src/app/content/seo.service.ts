import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Content, Lang } from './content.model';
import { LINKS } from './links';

/** Escribe idioma, título y metadatos. Corre también en el prerender, así cada idioma sale completo. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  apply(lang: Lang, { title, description }: Content['meta']): void {
    const url = lang === 'es' ? `${LINKS.site}/` : `${LINKS.site}/en/`;

    this.document.documentElement.lang = lang;
    this.title.setTitle(title);
    this.document.querySelector('link[rel=canonical]')?.setAttribute('href', url);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_AR' : 'en_US' });
  }
}
