import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../../../core/services/auth.service';
import { EstudianteDialogComponent } from '../estudiante-dialog/estudiante-dialog.component';

interface Alumno {
  id: number;
  codigo: string;
  usuario: { nombres: string; apellidos: string; email: string };
  carrera: { nombre: string };
}

@Component({
  selector: 'app-estudiantes-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatDialogModule],
  template: `
    <div class="list-container">
      <div class="header">
        <h2>Gestión de Estudiantes</h2>
        <button mat-flat-button color="primary" *ngIf="isAdmin" (click)="abrirDialogo()">
          <mat-icon>add</mat-icon> Nuevo Estudiante
        </button>
      </div>

      <div class="table-card" *ngIf="!loading(); else spinner">
        <table mat-table [dataSource]="estudiantes()" class="mat-elevation-z0">
          <ng-container matColumnDef="codigo">
            <th mat-header-cell *matHeaderCellDef> Código </th>
            <td mat-cell *matCellDef="let element"> {{element.codigo}} </td>
          </ng-container>

          <ng-container matColumnDef="nombre">
            <th mat-header-cell *matHeaderCellDef> Nombre </th>
            <td mat-cell *matCellDef="let element"> {{element.usuario?.nombres}} {{element.usuario?.apellidos}} </td>
          </ng-container>

          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef> Email </th>
            <td mat-cell *matCellDef="let element"> {{element.usuario?.email}} </td>
          </ng-container>

          <ng-container matColumnDef="carrera">
            <th mat-header-cell *matHeaderCellDef> Carrera </th>
            <td mat-cell *matCellDef="let element">
              <span class="badge">{{element.carrera?.nombre}}</span>
            </td>
          </ng-container>

          <ng-container matColumnDef="acciones">
            <th mat-header-cell *matHeaderCellDef> Acciones </th>
            <td mat-cell *matCellDef="let element">
              <button mat-icon-button color="warn" *ngIf="isAdmin" (click)="eliminar(element.id)"><mat-icon>delete</mat-icon></button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </div>

      <ng-template #spinner>
        <div class="spinner-container">
          <mat-spinner diameter="40"></mat-spinner>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .list-container {
      padding: 24px;
      animation: fadeIn 0.3s ease-out;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      h2 { margin: 0; font-weight: 500; color: #2c3e50; }
    }
    .table-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      overflow: hidden;
    }
    .spinner-container {
      display: flex;
      justify-content: center;
      padding: 48px;
    }
    .badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      background: #e3f2fd;
      color: #1976d2;
    }
    table { width: 100%; }
    th { color: #5f6368; font-weight: 500; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class EstudiantesListComponent implements OnInit {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private dialog = inject(MatDialog);
  
  estudiantes = signal<Alumno[]>([]);
  loading = signal(true);
  displayedColumns: string[] = ['codigo', 'nombre', 'email', 'carrera', 'acciones'];

  get isAdmin(): boolean {
    return this.auth.currentUser()?.rol === 'ADMIN';
  }

  ngOnInit() {
    this.cargarEstudiantes();
  }

  cargarEstudiantes() {
    this.loading.set(true);
    this.http.get<{success: boolean, data: Alumno[]}>('/api/admin/estudiantes').subscribe({
      next: (res) => {
        if (res.success) this.estudiantes.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        // Fallback demo data
        this.estudiantes.set([
          { id: 1, codigo: 'ALU-001', usuario: { nombres: 'Ana', apellidos: 'García', email: 'ana@test.com' }, carrera: { nombre: 'Ing. Sistemas' } }
        ]);
        this.loading.set(false);
      }
    });
  }

  abrirDialogo() {
    const dialogRef = this.dialog.open(EstudianteDialogComponent, {
      width: '500px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Create (Edit in a combined user/alumno struct is complex, so only Create/Delete for demo)
        this.http.post('/api/admin/estudiantes', result).subscribe(() => this.cargarEstudiantes());
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar este estudiante y su cuenta de usuario?')) {
      this.http.delete(`/api/admin/estudiantes/${id}`).subscribe({
        next: () => this.cargarEstudiantes(),
        error: (err) => alert('Error: ' + err.message)
      });
    }
  }
}
