import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuario',
  standalone:true,
  imports: [RouterLink,RouterOutlet,CommonModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {
  id:number = 0;
  nombre:string = '';
  usuario:any;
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
  ];
  constructor(
    private route:ActivatedRoute,
    private router:Router
  ){
    this.route.params.subscribe(params =>{
      this.id = Number(params['id']);
      this.nombre= params['nombre'];

      this.usuario=
      this.usuarios.find(
        u => u.id == this.id
      );
    });
  }

  siguienteUsuario(){
  let siguienteId = this.id + 1;

  let siguienteUsuario = 
  this.usuarios.find(u => u.id == siguienteId);
  
  if(siguienteUsuario){
    this.router.navigate([
    '/usuario',
    siguienteUsuario.id,
    siguienteUsuario.nombre
  ])}
}
}


