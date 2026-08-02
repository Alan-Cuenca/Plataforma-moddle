import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface MatriculaRequest {
  alumnoId: number;
  grupoClaseId: number;
}

export interface MatriculaResponse {
  success: boolean;
  message: string;
  data?: any;
  code?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MatriculaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/matriculas`;

  /**
   * Realiza una petición POST al backend para matricular a un alumno en un grupo de clase.
   * 
   * @param alumnoId - El identificador del alumno.
   * @param grupoClaseId - El identificador del grupo de clase.
   * @returns Un Observable con la respuesta del servidor.
   */
  matricularAlumno(alumnoId: number, grupoClaseId: number): Observable<MatriculaResponse> {
    const body: MatriculaRequest = {
      alumnoId,
      grupoClaseId
    };
    return this.http.post<MatriculaResponse>(this.apiUrl, body);
  }
}
