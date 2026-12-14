import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { AcercaDe } from './acerca-de/acerca-de';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'landing', component: Inicio },
  { path: 'acerca-de-mi', component: AcercaDe },
  { path: '**', component: NotFound }
];
