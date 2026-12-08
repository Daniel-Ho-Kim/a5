import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'explore',
    loadComponent: () => import('./explore/explore.page').then((m) => m.ExplorePage),
  },
  {
    path: 'recipe-detail/:id',
    loadComponent: () => import('./recipe-detail/recipe-detail.page').then((m) => m.RecipeDetailPage),
  },
  {
    path: 'saved',
    loadComponent: () => import('./saved/saved.page').then((m) => m.SavedPage),
  },
];
