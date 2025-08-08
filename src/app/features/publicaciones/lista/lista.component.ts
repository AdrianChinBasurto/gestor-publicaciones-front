import { Component } from '@angular/core';
import { PublicacionesApi } from '../publicaciones.service';

@Component({
  selector: 'app-lista',
  imports: [],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent {
  pubs:any[] = [];
  constructor(private api: PublicacionesApi) {}
  ngOnInit() { this.refresh(); }
  refresh() { this.api.listar().subscribe(d => this.pubs = d); }
  estado(id: String, nuevo: String) {
    this.api.cambiarEstado(id, nuevo).subscribe(() => this.refresh());
  }
}
