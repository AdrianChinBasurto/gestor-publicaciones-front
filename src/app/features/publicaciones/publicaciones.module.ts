import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule,Routes } from '@angular/router'; 


import { ListaComponent } from './lista/lista.component';
import { CrearComponent } from './crear/crear.component'; 

const routes:Routes=[
  {path:'',component:ListaComponent},
  {path:'crear',component:CrearComponent }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule, 
    FormsModule, 
    RouterModule.forChild(routes),
    ListaComponent,
    CrearComponent
  ]
})
export class PublicacionesModule { }
