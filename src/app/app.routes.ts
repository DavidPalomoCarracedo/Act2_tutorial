import { Routes } from '@angular/router';
import { Justificacion } from './pages/justificacion/justificacion';
import { Instalacion } from './pages/instalacion/instalacion';
import { HolaMundo } from './pages/primer-paso/primer-paso';
import { AplicacionEjemplo } from './pages/como-usarlo/como-usarlo';
import { Funcionamiento } from './pages/funcionamiento/funcionamiento';
import { conclusion } from './pages/conclusion/conclusion';

export const routes: Routes = [
  { path: '', redirectTo: 'justificacion', pathMatch: 'full' },
  { path: 'justificacion', component: Justificacion },
  { path: 'instalacion', component: Instalacion },
  { path: 'primer-paso', component: HolaMundo },
  { path: 'como-usarlo', component: AplicacionEjemplo },
  { path: 'funcionamiento', component: Funcionamiento },
  { path: 'conclusion', component: conclusion },
  { path: '**', redirectTo: 'justificacion' }
];