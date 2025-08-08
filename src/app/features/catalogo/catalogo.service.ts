import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; 
import { environment } from '../../../enviroments/environment';

@Injectable({ providedIn: 'root' })
export class CatalogoApi {
  constructor(private http: HttpClient){}
  listar(q?:string){ 
    const url = q ? `/catalogo?q=${encodeURIComponent(q)}` : '/catalogo';
    return this.http.get<any[]>(url);
  }
}