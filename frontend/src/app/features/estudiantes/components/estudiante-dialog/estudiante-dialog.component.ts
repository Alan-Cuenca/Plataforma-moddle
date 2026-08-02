import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface EstudianteDialogData {
  estudiante?: any; 
}

@Component({
  selector: 'app-estudiante-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.estudiante ? 'Editar Estudiante' : 'Nuevo Estudiante' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Código Estudiante</mat-label>
          <input matInput formControlName="codigo" placeholder="Ej. ALU-001" required>
        </mat-form-field>
        
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Nombres</mat-label>
            <input matInput formControlName="nombres" required>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Apellidos</mat-label>
            <input matInput formControlName="apellidos" required>
          </mat-form-field>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Cédula</mat-label>
            <input matInput formControlName="cedula" required>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" formControlName="email" required>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" *ngIf="!data.estudiante">
          <mat-label>Contraseña Temporal</mat-label>
          <input matInput type="password" formControlName="password" required>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>ID Carrera</mat-label>
          <input matInput type="number" formControlName="carreraId" required>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancelar</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">
        Guardar
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-top: 16px;
      min-width: 450px;
    }
    .row {
      display: flex;
      gap: 16px;
    }
    .row mat-form-field {
      flex: 1;
    }
  `]
})
export class EstudianteDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EstudianteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EstudianteDialogData
  ) {
    this.form = this.fb.group({
      codigo: [data.estudiante?.codigo || '', Validators.required],
      nombres: [data.estudiante?.usuario?.nombres || '', Validators.required],
      apellidos: [data.estudiante?.usuario?.apellidos || '', Validators.required],
      cedula: [data.estudiante?.usuario?.cedula || '', Validators.required],
      email: [data.estudiante?.usuario?.email || '', [Validators.required, Validators.email]],
      carreraId: [data.estudiante?.carreraId || 1, Validators.required]
    });
    
    // Solo requerir password si es nuevo
    if (!data.estudiante) {
      this.form.addControl('password', this.fb.control('', Validators.required));
    }
  }

  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
