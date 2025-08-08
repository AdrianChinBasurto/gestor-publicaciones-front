import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListaComponent } from './lista/lista.component';
import path from 'path';

const routes = [
  {path:'',component:ListaComponent}
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ListaComponent
  ]
})
export class CatalogoModule { }
