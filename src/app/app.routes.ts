import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'products',
        pathMatch: 'full'
    },
    {
        path:'counter',
        loadComponent: () => import('./pages/counter/counter').then(c => c.Counter)
    },
    {
        path:'products',
        loadComponent: () => import('./pages/products/products').then(c => c.Products)
    }
];
