import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './registro.html',
})
export class RegistroComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registroForm: FormGroup = this.fb.group(
    {
      usuario: ['', [Validators.required, Validators.minLength(4)]],
      contrasena: ['', [Validators.required, Validators.minLength(6)]],
      confirmarContrasena: ['', Validators.required],
    },
    { validators: this.passwordsCoinciden },
  );

  passwordsCoinciden(control: AbstractControl) {
    const password = control.get('contrasena')?.value;
    const confirmar = control.get('confirmarContrasena')?.value;
    if (password !== confirmar) {
      control.get('confirmarContrasena')?.setErrors({ noCoinciden: true });
      return { noCoinciden: true };
    }
    return null;
  }

  registrar() {
    if (this.registroForm.invalid) return;

    const datosEnvio = {
      usuario: this.registroForm.value.usuario,
      contrasena: this.registroForm.value.contrasena,
    };

    this.authService.registro(datosEnvio).subscribe({
      next: () => {
        alert('Registro exitoso. Ahora puedes iniciar sesión.');
        this.router.navigate(['/login']);
      },
      error: (err) => alert('Error al registrar usuario'),
    });
  }
}
