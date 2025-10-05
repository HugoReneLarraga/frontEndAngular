import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { UsuariosComponent } from '../components/usuarios/usuarios.component';
import { AcercaComponent } from '../components//acerca/acerca.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // redirección inicial
  { path: 'home', component: HomeComponent },
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'acerca', component: AcercaComponent },
  { path: '**', redirectTo: '/home' } // ruta por defecto si no existe
];