import { Routes } from '@angular/router';
import { MascotasListComponent } from './components/mascotas-list/mascotas-list';
import { MascotasForm } from './components/mascotas-form/mascotas-form';
import { LoginComponent } from './components/login/login'; 
import { RegistroComponent } from './components/registro/registro';

import { authGuard } from './authentication/auth.guards'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  
  { path: '', component: MascotasListComponent, canActivate: [authGuard] }, 
  { path: 'agregar-mascota', component: MascotasForm, canActivate: [authGuard] }, 
  { path: 'editar-mascota/:id', component: MascotasForm, canActivate: [authGuard] }, 
  
  { path: '**', redirectTo: '' } 
];