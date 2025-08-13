import { Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', component: WelcomeComponent },
  {
    path: 'training',
    loadComponent: () =>
      import('./training/training.component').then((m) => m.TrainingComponent),
    canMatch: [authGuard],
  },
];
