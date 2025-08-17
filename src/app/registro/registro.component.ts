import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro.component.html'
})
export class RegistroComponent {
  usuario = {
    name: '',
    email: '',
    password: '',
    role: 'usuario', // rol fijo
    status: 'activo'
  };

  constructor(private usersService: UsersService, private router: Router) {}

  registrarUsuario(): void {
    const { name, email, password } = this.usuario;

    if (!name || !email || !password) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    this.usersService.createUser(this.usuario).subscribe({
      next: () => {
        alert('🎉 Registrado correctamente');
        this.router.navigate(['/perfil']);
      },
      error: (err) => {
        console.error('Error al registrar:', err);
        alert('❌ Error al registrar. Intenta nuevamente.');
      }
    });
  }
}

