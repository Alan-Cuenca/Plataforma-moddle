import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../core/services/auth.service';

interface DashboardStats {
  totalAlumnos: number;
  materiasActivas: number;
  carrerasRegistradas: number;
  periodoActual: string;
}

interface MatriculaReciente {
  id: number;
  alumnoNombre: string;
  materia: string;
  carrera: string;
  fecha: string;
  estado: string;
}

interface KpiCard {
  label: string;
  value: string | number;
  icon: string;
  color: string;
  bgColor: string;
  sublabel: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatChipsModule,
    DatePipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  loading = signal(true);
  readonly today = new Date();

  stats = signal<DashboardStats>({
    totalAlumnos: 0,
    materiasActivas: 0,
    carrerasRegistradas: 0,
    periodoActual: '—',
  });

  matriculasRecientes = signal<MatriculaReciente[]>([]);

  readonly tableColumns = ['alumno', 'materia', 'carrera', 'fecha', 'estado'];

  readonly kpiCards = signal<KpiCard[]>([]);

  constructor(
    readonly authService: AuthService,
    private readonly http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  get greeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  }

  get userName(): string {
    return this.authService.currentUser()?.nombres ?? 'Usuario';
  }

  get isAdmin(): boolean {
    return this.authService.currentUser()?.rol === 'ADMIN';
  }

  private loadDashboard(): void {
    this.http.get<{ success: boolean; data: DashboardStats }>('/api/dashboard/stats').subscribe({
      next: res => {
        this.stats.set(res.data);
        this.buildKpiCards(res.data);
      },
      error: () => {
        // Datos de demostración si el endpoint no existe aún
        const demo: DashboardStats = {
          totalAlumnos: 127,
          materiasActivas: 24,
          carrerasRegistradas: 4,
          periodoActual: '2026-II',
        };
        this.stats.set(demo);
        this.buildKpiCards(demo);
      },
    });

    this.http.get<{ success: boolean; data: MatriculaReciente[] }>('/api/dashboard/matriculas-recientes').subscribe({
      next: res => {
        this.matriculasRecientes.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        // Datos de demostración
        this.matriculasRecientes.set([
          { id: 1, alumnoNombre: 'Ana García López', materia: 'Cálculo I', carrera: 'Ing. en Sistemas', fecha: '2026-08-01', estado: 'ACTIVA' },
          { id: 2, alumnoNombre: 'Luis Martínez Ruiz', materia: 'Álgebra Lineal', carrera: 'Ing. Industrial', fecha: '2026-08-01', estado: 'ACTIVA' },
          { id: 3, alumnoNombre: 'María Rodríguez S.', materia: 'Programación I', carrera: 'Ing. en Sistemas', fecha: '2026-07-31', estado: 'ACTIVA' },
          { id: 4, alumnoNombre: 'Carlos Vega Torres', materia: 'Física General', carrera: 'Ing. Civil', fecha: '2026-07-31', estado: 'ACTIVA' },
          { id: 5, alumnoNombre: 'Sofía Herrera P.', materia: 'Estadística', carrera: 'Ing. Industrial', fecha: '2026-07-30', estado: 'PENDIENTE' },
        ]);
        this.loading.set(false);
      },
    });
  }

  private buildKpiCards(data: DashboardStats): void {
    this.kpiCards.set([
      {
        label: 'Alumnos Matriculados',
        value: data.totalAlumnos,
        icon: 'group',
        color: '#1b5e20',
        bgColor: '#e8f5e9',
        sublabel: 'Activos este período',
      },
      {
        label: 'Materias Activas',
        value: data.materiasActivas,
        icon: 'menu_book',
        color: '#1565c0',
        bgColor: '#e3f2fd',
        sublabel: 'En oferta académica',
      },
      {
        label: 'Carreras Registradas',
        value: data.carrerasRegistradas,
        icon: 'account_balance',
        color: '#6a1b9a',
        bgColor: '#f3e5f5',
        sublabel: 'Programas activos',
      },
      {
        label: 'Período Académico',
        value: data.periodoActual,
        icon: 'calendar_today',
        color: '#e65100',
        bgColor: '#fff3e0',
        sublabel: 'Semestre en curso',
      },
    ]);
  }
}
