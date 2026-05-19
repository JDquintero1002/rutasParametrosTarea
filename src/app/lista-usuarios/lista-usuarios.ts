import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-usuarios',
  imports: [RouterLink,CommonModule],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.css',
})
export class ListaUsuarios {
  usuarios =[
    {
      id:1,
      nombre:'Juan',
      apellido:'Quintero'
    },
    {
      id:2,
      nombre:'Kevin',
      apellido:'Cano'
    },
    {
      id:3,
      nombre:'Andres',
      apellido:'Ordonez'
    }
  ]
}
