import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.authUrl;

  login(credenciales: any) {
    return this.http
      .post<{ token: string }>(this.apiUrl + '/login', credenciales)
      .pipe(tap((respuesta) => this.guardarToken(respuesta.token)));
  }

  registro(datosUsuario: any) {
    return this.http.post(this.apiUrl + '/registro', datosUsuario, { responseType: 'text' });
  }

  guardarToken(token: string) {
    localStorage.setItem('jwt_token', token);
  }

  obtenerToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  estaAutenticado(): boolean {
    return this.obtenerToken() !== null;
  }

  logout() {
    localStorage.removeItem('jwt_token');
  }
}
