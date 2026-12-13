import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Tarefas } from './components/tarefas/tarefas';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'tarefas', component: Tarefas },
  { path: '**', redirectTo: '' }
];