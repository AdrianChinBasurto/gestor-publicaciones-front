import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../enviroments/environment";

@Injectable({providedIn: 'root'})
export class PublicacionesApi {
    base = environment.apiBaseUrl + '/publicaciones';
    constructor(private http: HttpClient) {}

    listar(){ return this.http.get<any[]>(this.base); }
    crear(dto: any){ return this.http.post(this.base, dto); }
    cambiarEstado(id: String, nuevo: String){
        return this.http.patch<any>(`${this.base}/${id}/estado?estado=${nuevo}`, {});
    }
}