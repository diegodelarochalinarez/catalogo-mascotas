import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mascota } from '../model/mascota.model';
import { ApiResponse } from '../model/apiresponse';

@Injectable({
  providedIn: 'root',
})
export class MascotasService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAllMascotas(): Observable<Mascota[]> {
    const response = this.http.get<ApiResponse<Mascota[]>>(this.apiUrl + '/mascotas');
    return response.pipe(map((res) => res.contenido)) ;
  }

  getMascotaById(id: number): Observable<Mascota> {
    const response = this.http.get<ApiResponse<Mascota>>(this.apiUrl + '/mascotas/' + id);
    return response.pipe(map((res) => res.contenido));
  }

  createMascota(mascota: Mascota): Observable<Mascota> {
    const response = this.http.post<ApiResponse<Mascota>>(this.apiUrl + '/mascotas', mascota);
    return response.pipe(map((res) => res.contenido));
  }

  updateMascota(id: number, mascota: Mascota): Observable<Mascota> {
    const response = this.http.put<ApiResponse<Mascota>>(this.apiUrl + '/mascotas/' + id, mascota);
    return response.pipe(map((res) => res.contenido));
  }

  deleteMascota(id: number): Observable<any> {
    return this.http.delete(this.apiUrl + '/mascotas/' + id, {});
  }
}
