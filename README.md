# Portfolio de Francisco Larrosa

Sitio personal en [franciscolarrosa.com.ar](https://franciscolarrosa.com.ar), en español (`/`) e inglés (`/en/`).

Angular 22 con componentes standalone, Signals y `OnPush`. Las dos páginas se prerenderizan en el build y se hidratan en el navegador.

## Desarrollo

Requiere Node.js 22 y npm.

```bash
npm ci
npm start
```

`npm run prod` deja el sitio estático en `dist/portfolio/browser/`.

## Dónde está cada cosa

- `src/app/content/es.ts` y `en.ts`: todos los textos. El modelo compartido evita que un idioma quede incompleto.
- `src/app/content/links.ts`: email, redes, CV y enlaces de Gatarsis.
- `src/app/portfolio/`: portada, experiencia, proyectos y contacto.
- `src/app/gatarsis/`: caso de estudio, con las pantallas y la simulación de compras simultáneas.
- `src/app/contact/`: formulario. EmailJS se descarga recién al enviar.
- `src/styles.scss`: colores, tipografía y botones.

## Qué actualizar con el tiempo

Las cifras de Gatarsis (`gatarsis.figures`) son una foto de diciembre de 2026. Al cambiarlas, renová también `figuresNote` y las capturas de `src/assets/img/gatarsis/`.
