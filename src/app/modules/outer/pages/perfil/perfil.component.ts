import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Usuario {
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
}

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  usuario: Usuario | null = null;
  cargando = true;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<Usuario>('/api/usuario/perfil').subscribe({
      next: (data) => {
        this.usuario = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener perfil:', err);
        this.error = 'No se pudo cargar el perfil.';
        this.cargando = false;
      }
    });
  }
}
