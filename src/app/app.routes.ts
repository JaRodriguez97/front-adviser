import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePage),
  },
  // {
  //   path: 'conversation/:sender',
  //   loadComponent: () =>
  //     import('./pages/conversation/conversation.page').then(
  //       (m) => m.ConversationPage,
  //     ),
  // },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
