import { Routes } from '@angular/router';
import { PROJECTS } from './data/portfolio-data';

export const routes: Routes = [
  {
    path: '',
    title: 'Home — Jibrilian Wulsa Ariswanto',
    loadComponent: () => import('./pages/home').then((m) => m.HomePage),
  },
  {
    path: 'works',
    title: 'Works — Jibrilian Wulsa Ariswanto',
    loadComponent: () => import('./pages/works').then((m) => m.WorksPage),
  },
  {
    path: 'works/:slug',
    title: (route) => {
      const slug = route.paramMap.get('slug');
      const found = PROJECTS.find((p) => p.slug === slug);
      return found
        ? `${found.title} — Jibrilian Wulsa Ariswanto`
        : 'Project View — Jibrilian Wulsa Ariswanto';
    },
    loadComponent: () => import('./pages/project-detail').then((m) => m.ProjectDetailPage),
  },
  {
    path: 'contact',
    title: 'Contact — Jibrilian Wulsa Ariswanto',
    loadComponent: () => import('./pages/contact').then((m) => m.ContactPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
