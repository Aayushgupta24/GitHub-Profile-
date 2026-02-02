import { Routes } from '@angular/router';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
  { path: '', component: ProfileComponent },
  { path: 'repositories', component: ProfileComponent, data: { tab: 'repositories' } },
  { path: 'projects', component: ProfileComponent, data: { tab: 'projects' } },
  { path: 'packages', component: ProfileComponent, data: { tab: 'packages' } },
  { path: '**', redirectTo: '' },
];
