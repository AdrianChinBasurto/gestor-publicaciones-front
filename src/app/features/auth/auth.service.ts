import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../enviroments/environment";

@Injectable({ providedIn: 'root'})
export class AuthService {
    private tokenKey = 'access_token';

    constructor(private http: HttpClient) {}

    register(data: any){
        return this.http.post(`${environment.apiBaseUrl}/auth/register`, data);
    }

    login(email: string, password: string) {
        return this.http.post<any>(`${environment.apiBaseUrl}/auth/login`, { email, password });
    }

    saveToken(t: string) { localStorage.setItem(this.tokenKey, t); }
    getToken(): string | null {return localStorage.getItem(this.tokenKey); }
    isLoggedIn(): boolean {return !!this.getToken();}
    logout() {localStorage.removeItem(this.tokenKey);}
}