import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SeriesService {
  // Inyectamos el cliente HTTP (Tema 7)
  private httpClient = inject(HttpClient);
  private url = 'https://peticiones.online/api/series';

  // GET: Obtener listado
  getAll(): Observable<any> {
    return this.httpClient.get<any>(this.url);
  }

  // POST: Crear nueva serie
  create(serie: any): Observable<any> {
    return this.httpClient.post<any>(this.url, serie);
  }
}
