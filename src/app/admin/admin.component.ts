import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService, Usuario, NewUser } from '../services/users.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  users: Usuario[] = [];

  usuarioSeleccionado: Usuario | null = null;
  mostrarFormulario: boolean = false;
  modoEdicion: boolean = false;

  // Formulario para crear o editar usuario
  usuarioForm: Partial<Usuario> & { password?: string } = {
    name: '',
    email: '',
    role: 'empleado',
    status: 'activo',
    password: ''
  };

  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'success';

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usersService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  verPerfil(user: Usuario): void {
    this.usuarioSeleccionado = user;
    this.mostrarFormulario = false;
  }

  abrirFormularioNuevo(): void {
    this.modoEdicion = false;
    this.usuarioForm = {
      name: '',
      email: '',
      role: 'empleado',
      status: 'activo',
      password: ''
    };
    this.mostrarFormulario = true;
    this.usuarioSeleccionado = null;
  }

  editarUsuario(user: Usuario): void {
    this.modoEdicion = true;
    this.usuarioForm = { ...user };
    this.mostrarFormulario = true;
    this.usuarioSeleccionado = null;
  }

  guardarUsuario(): void {
  const { name, email, password, role, status } = this.usuarioForm;

  if (!name || !email || (!this.modoEdicion && !password)) {
    this.mostrarMensaje('Por favor, completa nombre, correo y contraseña.', 'danger');
    return;
  }

  if (this.modoEdicion && this.usuarioForm.id) {
    const datosActualizados: Partial<Usuario> & { password?: string } = {
      name,
      email,
      role,
      status
    };

    // Solo incluir la contraseña si se ha ingresado una nueva válida
    if (password && password.trim().length >= 6) {
      datosActualizados.password = password;
    }

    this.usersService.updateUser(this.usuarioForm.id, datosActualizados).subscribe(() => {
      this.mostrarMensaje('Usuario actualizado correctamente.', 'success');
      this.cargarUsuarios();
    });
  } else {
    const nuevoUsuario: NewUser = {
      name,
      email,
      password: password!,
      role: role || 'empleado',
      status: status || 'activo'
    };

    this.usersService.createUser(nuevoUsuario).subscribe(() => {
      this.mostrarMensaje('Usuario añadido correctamente.', 'success');
      this.cargarUsuarios();
    });
  }

  this.mostrarFormulario = false;
  this.usuarioForm = {
    name: '',
    email: '',
    role: 'empleado',
    status: 'activo',
    password: ''
  };
}


  eliminarUsuario(id: number): void {
    const confirmar = confirm('¿Eliminar este usuario?');
    if (confirmar) {
      this.usersService.deleteUser(id).subscribe(() => {
        this.mostrarMensaje('Usuario eliminado correctamente.', 'success');
        this.cargarUsuarios();
      });
      this.usuarioSeleccionado = null;
      this.mostrarFormulario = false;
    }
  }

  mostrarMensaje(msg: string, tipo: 'success' | 'danger' | 'info' = 'success'): void {
    this.mensaje = msg;
    this.tipoMensaje = tipo;
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}



