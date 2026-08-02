import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

export interface ProfesorDialogData {
  profesor?: any; 
}

@Component({
  selector: 'app-profesor-dialog',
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
    <h2 mat-dialog-title>{{ data.profesor ? 'Editar Profesor' : 'Nuevo Profesor' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Código Profesor</mat-label>
          <input matInput formControlName="codigo" placeholder="Ej. PRF-001" required>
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

        <mat-form-field appearance="outline" *ngIf="!data.profesor">
          <mat-label>Contraseña Temporal</mat-label>
          <input matInput type="password" formControlName="password" required>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Especialidad</mat-label>
          <input matInput formControlName="especialidad">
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
export class ProfesorDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ProfesorDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ProfesorDialogData
  ) {
    this.form = this.fb.group({
      codigo: [data.profesor?.codigo || '', Validators.required],
      nombres: [data.profesor?.usuario?.nombres || '', Validators.required],
      apellidos: [data.profesor?.usuario?.apellidos || '', Validators.required],
      cedula: [data.profesor?.usuario?.cedula || '', Validators.required],
      email: [data.profesor?.usuario?.email || '', [Validators.required, Validators.email]],
      especialidad: [data.profesor?.especialidad || '']
    });
    
    // Solo requerir password si es nuevo
    if (!data.profesor) {
      this.form.addControl('password', this.fb.control('', Validators.required));
    }
  }

  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
