import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MascotasService } from '../../services/mascotas';
import { Mascota } from '../../model/mascota.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-mascotas-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mascotas-form.html',
  styleUrl: './mascotas-form.css',
})
export class MascotasForm {
  private fb = inject(FormBuilder);
  private mascotasService = inject(MascotasService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  mascotasForm!: FormGroup;
  mascotaActualId?: number;

  ngOnInit() {
    this.inicializarFormulario();
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.mascotaActualId = Number(idParam);
      const mascotaSeleccionada = history.state.mascotaEdit;

      if (mascotaSeleccionada) {
        this.cargarDatosParaEdicion(mascotaSeleccionada);
      } else {
        this.router.navigate(['/']);
      }
    }
  }

  inicializarFormulario() {
    this.mascotasForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)]],
      nombreDueno: ['', [Validators.required, Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)]],
      enfermedad: ['', [Validators.required, Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)]],
      edad: ['', [Validators.required, Validators.min(0)]],
      fechaIngreso: ['', [Validators.required]],
    });
  }

  cargarDatosParaEdicion(mascota: Mascota) {
  this.mascotaActualId = mascota.id;
  if (mascota.fechaIngreso) {
    mascota.fechaIngreso = mascota.fechaIngreso.toString().split('T')[0];
  }
  this.mascotasForm.patchValue(mascota);
  this.mascotasForm.get('fechaIngreso')?.disable();
}

  guardar() {
    if (this.mascotasForm.invalid) {
      this.mascotasForm.markAllAsTouched();
      return;
    }

    const datosMascota: Mascota = this.mascotasForm.getRawValue();

    if (this.mascotaActualId) {
      this.mascotasService.updateMascota(this.mascotaActualId, datosMascota).subscribe({
        next: () => {
          alert('Actualizada con éxito');
          this.router.navigate(['/']);
        },
      });
    } else {
      this.mascotasService.createMascota(datosMascota).subscribe({
        next: () => {
          alert('Registrada con éxito');
          this.router.navigate(['/']);
        },
      });
    }
  }
}
