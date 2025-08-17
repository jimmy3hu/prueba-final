import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  usuario = {
    email: '',
    password: '',
    rememberMe: false
  };

  errorMsg = ''; // ✅ Soluciona el error NG9

  constructor(private http: HttpClient, private router: Router) {}

  login(): void {
    const { email, password } = this.usuario;

    if (!email || !password) {
      this.errorMsg = 'Por favor, completa todos los campos.';
      return;
    }

    this.http.post<any>('http://localhost:8080/api/login', { email, password }).subscribe({
      next: (res) => {
        const token = res.token;

        if (!token) {
          this.errorMsg = 'Respuesta inválida del servidor.';
          return;
        }

        localStorage.setItem('token', token);

        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const { role, name, email } = payload;

          // Guardar datos del usuario
          localStorage.setItem('usuario', JSON.stringify({ name, email, role }));

          alert(`Bienvenido, ${name}`);
          this.errorMsg = ''; // Limpia el mensaje de error

          if (role === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/perfil']);
          }
        } catch (error) {
          console.error('Error al decodificar el token:', error);
          this.errorMsg = 'Error inesperado. Intenta nuevamente.';
        }
      },
      error: (err) => {
        console.error('Error en el login:', err);
        this.errorMsg = 'Correo o contraseña incorrectos';
      }
    });
  }

  irARegistro(): void {
    this.router.navigate(['/registro']);
  }
}





