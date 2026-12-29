import { Routes } from '@angular/router';
import { PortfolioComponent } from './portfolio/portfolio.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: PortfolioComponent, data: { lang: 'es' } },
  { path: 'en', component: PortfolioComponent, data: { lang: 'en' } },
  { path: '**', redirectTo: '' },
];
