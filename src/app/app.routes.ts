import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    },
    {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then(m => m.About)
    },
    {
        path: 'services',
        loadComponent: () => import('./pages/services/services').then(m => m.Services)
    }
    , 
    {
        path: 'results',
        loadComponent: () => import('./pages/results/results').then(m => m.Results)
    }, 
    {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then(m => m.Contact)
    }
];
