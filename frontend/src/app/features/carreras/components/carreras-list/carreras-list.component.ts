import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../../../core/services/auth.service';
import { CarreraDialogComponent } from '../carrera-dialog/carrera-dialog.component';

interface Carrera {
  id: number;
  nombre: string;
  codigo: string;
  descripcion: string;
  activa: boolean;
}

@Component({
  selector: 'app-carreras-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatDialogModule],
  template: `
    <div class="list-container">
      <div class="header">
        <h2>Gestión de Carreras</h2>
        <button mat-flat-button color="primary" *ngIf="isAdmin" (click)="abrirDialogo()">
          <mat-icon>add</mat-icon> Nueva Carrera
        </button>
      </div>

      <div class="table-card" *ngIf="!loading(); else spinner">
        <table mat-table [dataSource]="carreras()" class="mat-elevation-z0">
          <ng-container matColumnDef="codigo">
            <th mat-header-cell *matHeaderCellDef> Código </th>
            <td mat-cell *matCellDef="let element"> {{element.codigo}} </td>
          </ng-container>

          <ng-container matColumnDef="nombre">
            <th mat-header-cell *matHeaderCellDef> Nombre </th>
            <td mat-cell *matCellDef="let element"> {{element.nombre}} </td>
          </ng-container>

          <ng-container matColumnDef="estado">
            <th mat-header-cell *matHeaderCellDef> Estado </th>
            <td mat-cell *matCellDef="let element"> 
              <span class="badge" [class.active]="element.activa">{{element.activa ? 'Activa' : 'Inactiva'}}</span>
            </td>
          </ng-container>

          <ng-container matColumnDef="acciones">
            <th mat-header-cell *matHeaderCellDef> Acciones </th>
            <td mat-cell *matCellDef="let element">
              <button mat-icon-button color="primary" *ngIf="isAdmin" (click)="abrirDialogo(element)"><mat-icon>edit</mat-icon></button>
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
      background: #f1f3f4;
      color: #5f6368;
    }
    .badge.active {
      background: #e6f4ea;
      color: #1e8e3e;
    }
    table { width: 100%; }
    th { color: #5f6368; font-weight: 500; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class CarrerasListComponent implements OnInit {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private dialog = inject(MatDialog);
  
  carreras = signal<Carrera[]>([]);
  loading = signal(true);
  displayedColumns: string[] = ['codigo', 'nombre', 'estado', 'acciones'];

  get isAdmin(): boolean {
    return this.auth.currentUser()?.rol === 'ADMIN';
  }

  ngOnInit() {
    this.cargarCarreras();
  }

  cargarCarreras() {
    this.loading.set(true);
    this.http.get<{success: boolean, data: Carrera[]}>('/api/admin/carreras').subscribe({
      next: (res) => {
        if (res.success) this.carreras.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        // Fallback demo data if API fails
        this.carreras.set([
          { id: 1, nombre: 'Ingeniería en Sistemas', codigo: 'ING-SIS', descripcion: '', activa: true },
          { id: 2, nombre: 'Ingeniería Industrial', codigo: 'ING-IND', descripcion: '', activa: true }
        ]);
        this.loading.set(false);
      }
    });
  }

  abrirDialogo(carrera?: Carrera) {
    const dialogRef = this.dialog.open(CarreraDialogComponent, {
      width: '500px',
      data: { carrera }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (carrera) {
          this.http.put(`/api/admin/carreras/${carrera.id}`, result).subscribe(() => this.cargarCarreras());
        } else {
          this.http.post('/api/admin/carreras', result).subscribe(() => this.cargarCarreras());
        }
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar esta carrera?')) {
      this.http.delete(`/api/admin/carreras/${id}`).subscribe({
        next: () => this.cargarCarreras(),
        error: (err) => alert('Error: ' + err.message)
      });
    }
  }
}
