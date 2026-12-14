import { Routes } from '@angular/router';

const siteName = 'Varun Nallamothu';

export const routes: Routes = [
  {
    path: '',
    title: `${siteName} | AI Full-Stack Developer`,
    loadComponent: () =>
      import('./landing-page/landing-page.component').then((m) => m.LandingPageComponent),
  },
  {
    path: 'resume',
    title: `Resume | ${siteName}`,
    loadComponent: () => import('./resume/resume.component').then((m) => m.ResumeComponent),
  },
  {
    path: 'projects',
    title: `Projects | ${siteName}`,
    loadComponent: () => import('./projects/projects.component').then((m) => m.ProjectsComponent),
  },
  {
    path: 'contact',
    title: `Contact | ${siteName}`,
    loadComponent: () => import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  { path: '**', redirectTo: '' },
];
