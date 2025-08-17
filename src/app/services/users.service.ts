import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Usuario completo (como lo devuelve el backend)
export interface Usuario {
  id: number;
  name: string;
  email: string;
  password?: string; // opcional si no se devuelve
  role?: string;
  status?: string;
}

// Usuario para registro (sin id)
export interface NewUser {
  name: string;
  email: string;
  password: string;
  role?: string;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'http://localhost:8080/api/users'; // ✅ puerto correcto

  constructor(private http: HttpClient) {}

  // 🔹 Obtener todos los usuarios
  getUsers(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  // 🔹 Crear nuevo usuario (registro)
  createUser(user: NewUser): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, user);
  }

  // 🔹 Actualizar usuario
  updateUser(id: number, user: Partial<Usuario>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, user);
  }

  // 🔹 Eliminar usuario
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // 🔹 Login de usuario (ajustado si usas /api/auth/login)
  login(credentials: { email: string; password: string }): Observable<Usuario> {
    return this.http.post<Usuario>('http://localhost:8080/api/auth/login', credentials);
  }
}
