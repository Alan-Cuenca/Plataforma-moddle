import { Component, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../shared/shared.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatriculaService } from '../../../../core/services/matricula.service';
import { Subject, takeUntil } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-registro-matricula',
  imports: [SharedModule],
  templateUrl: './registro-matricula.component.html',
  styleUrl: './registro-matricula.component.scss'
})
export class RegistroMatriculaComponent implements OnDestroy {
  matriculaForm: FormGroup;
  private destroy$ = new Subject<void>();
  isSubmitting = false;

  constructor(
    private fb: FormBuilder, 
    private snackBar: MatSnackBar,
    private matriculaService: MatriculaService
  ) {
    this.matriculaForm = this.fb.group({
      alumnoId: ['', [Validators.required, Validators.min(1)]],
      grupoClaseId: ['', [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit(): void {
    if (this.matriculaForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    const { alumnoId, grupoClaseId } = this.matriculaForm.value;

    this.matriculaService.matricularAlumno(alumnoId, grupoClaseId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.isSubmitting = false;
          this.snackBar.open('¡Matrícula registrada con éxito!', 'Cerrar', {
            duration: 4000,
            panelClass: ['success-snackbar']
          });
          this.matriculaForm.reset();
        },
        error: (error: HttpErrorResponse) => {
          this.isSubmitting = false;
          let errorMessage = 'Ocurrió un error inesperado al registrar la matrícula.';
          
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }

          this.snackBar.open(errorMessage, 'Cerrar', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
