import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MascotasService } from '../../services/mascotas';
import { Mascota } from '../../model/mascota.model';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mascotas-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './mascotas-list.html',
  styleUrl: './mascotas-list.css',
})
export class MascotasListComponent implements OnInit {
  private mascotasService = inject(MascotasService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  mascotas: Mascota[] = [];
  mascotasFiltradas: Mascota[] = [];

  filtroNombre: string = '';
  filtroEnfermedad: string = '';
  filtroFecha: string = '';

  ngOnInit() {
    this.cargarMascotas();
  }

  cargarMascotas() {
    this.mascotasService.getAllMascotas().subscribe({
      next: (data) => {
        this.mascotas = data;
        this.mascotasFiltradas = [...this.mascotas];
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al conectar con Spring Boot:', err),
    });
  }

  aplicarFiltros() {
    this.mascotasFiltradas = this.mascotas.filter((mascota) => {
      const coincideNombre = mascota.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase());

      const coincideEnfermedad = mascota.enfermedad
        .toLowerCase()
        .includes(this.filtroEnfermedad.toLowerCase());

      const coincideFecha = this.filtroFecha
        ? mascota.fechaIngreso.toString().includes(this.filtroFecha)
        : true;

      return coincideNombre && coincideEnfermedad && coincideFecha;
    });
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar esta mascota?')) {
      this.mascotasService.deleteMascota(id).subscribe({
        next: () => {
          this.mascotas = this.mascotas.filter((m) => m.id !== id);
          this.aplicarFiltros();
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error al eliminar la mascota:', err),
      });
    }

  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
