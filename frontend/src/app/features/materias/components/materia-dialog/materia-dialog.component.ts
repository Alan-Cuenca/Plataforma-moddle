import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

export interface MateriaDialogData {
  materia?: any; // If editing
}

@Component({
  selector: 'app-materia-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.materia ? 'Editar Materia' : 'Nueva Materia' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Código</mat-label>
          <input matInput formControlName="codigo" placeholder="Ej. MAT-101" required>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Nombre de la Materia</mat-label>
          <input matInput formControlName="nombre" placeholder="Ej. Cálculo I" required>
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Créditos</mat-label>
            <input matInput type="number" formControlName="creditos" required>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Semestre</mat-label>
            <input matInput type="number" formControlName="semestre" required>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>ID Carrera</mat-label>
          <input matInput type="number" formControlName="carreraId" required>
        </mat-form-field>
        
        <div class="toggle-container">
          <mat-slide-toggle formControlName="activa">Materia Activa</mat-slide-toggle>
        </div>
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
      min-width: 400px;
    }
    .row {
      display: flex;
      gap: 16px;
    }
    .row mat-form-field {
      flex: 1;
    }
    .toggle-container {
      padding: 8px 0;
    }
  `]
})
export class MateriaDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<MateriaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MateriaDialogData
  ) {
    this.form = this.fb.group({
      codigo: [data.materia?.codigo || '', Validators.required],
      nombre: [data.materia?.nombre || '', Validators.required],
      creditos: [data.materia?.creditos || 4, [Validators.required, Validators.min(1)]],
      semestre: [data.materia?.semestre || 1, [Validators.required, Validators.min(1)]],
      carreraId: [data.materia?.carreraId || 1, Validators.required],
      activa: [data.materia?.activa ?? true]
    });
  }

  save() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }
}
