import { Routes } from '@angular/router';
import { Usuario } from './usuario/usuario';
import { ListaUsuarios } from './lista-usuarios/lista-usuarios';

export const routes: Routes = [
    {path:'',component:ListaUsuarios},
    {path:'Usuarios', component:ListaUsuarios},
    {path:'usuario/:id/:nombre', component:Usuario}
];
