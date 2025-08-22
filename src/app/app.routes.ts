import { Routes } from '@angular/router';
import { IntroScreenComponent } from './pages/intro-screen/intro-screen.component';
import { UsersTableComponent } from './pages/users-table/user-table.component';

export const routes: Routes = [
  {
    path: '',
    component: IntroScreenComponent,
  },
  {
    path: 'users',
    component: UsersTableComponent,
  },
];
