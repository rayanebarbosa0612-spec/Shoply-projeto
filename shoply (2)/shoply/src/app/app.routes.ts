import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
  { path: 'produtos', loadComponent: () => import('./pages/produtos/produtos.page').then((m) => m.ProdutosPage) },
  // Rota com parâmetro: /produto/15
  { path: 'produto/:id', loadComponent: () => import('./pages/detalhe/detalhe.page').then((m) => m.DetalhePage) },
  { path: 'carrinho', loadComponent: () => import('./pages/carrinho/carrinho.page').then((m) => m.CarrinhoPage) },
  { path: '**', redirectTo: 'home' },
];
