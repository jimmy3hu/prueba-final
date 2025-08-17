import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../../../core/services/product.service';

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tables.component.html',
  styleUrls: ['./tables.component.css']
})
export class TablesComponent implements OnInit {
  productos: Product[] = [];
  productoEditable: Product | null = null;

  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' = 'success';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productService.getProducts().subscribe(data => {
      this.productos = [...data];
    });
  }

  mostrarMensaje(msg: string, tipo: 'success' | 'danger' = 'success'): void {
    this.mensaje = msg;
    this.tipoMensaje = tipo;
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }

  agregarProducto(producto: Product): void {
    producto.nombre = producto.nombre.trim().toLowerCase();
    this.productService.createProduct(producto).subscribe({
      next: () => {
        this.mostrarMensaje('Producto agregado exitosamente.', 'success');
        this.cargarProductos();
      },
      error: err => {
        console.error(err);
        this.mostrarMensaje('Error al agregar el producto.', 'danger');
      }
    });
  }

  verProducto(p: Product): void {
    alert(
      `${p.nombre}\n` +
      `Categoría: ${p.categoria}\n` +
      `Stock: ${p.stock}\n` +
      `Precio: S/. ${p.precioUnitario}\n` +
      `Proveedor: ${p.proveedor}`
    );
  }

  editarProducto(producto: Product): void {
    this.productoEditable = { ...producto };
    const modal = document.getElementById('modalEditar');
    if (modal) {
      const modalInstance = new (window as any).bootstrap.Modal(modal);
      modalInstance.show();
    }
  }

  guardarEdicion(): void {
    if (!this.productoEditable) return;

    const nombre = this.productoEditable.nombre.trim().toLowerCase();
    const productoActualizado = {
      ...this.productoEditable,
      nombre
    };

    this.productService.updateProduct(productoActualizado).subscribe({
      next: () => {
        this.mostrarMensaje('Producto actualizado correctamente.', 'success');
        this.productoEditable = null;
        const modal = document.getElementById('modalEditar');
        if (modal) {
          const modalInstance = new (window as any).bootstrap.Modal(modal);
          modalInstance.hide();
        }
        this.cargarProductos();
      },
      error: err => {
        console.error(err);
        this.mostrarMensaje('Error al actualizar el producto.', 'danger');
      }
    });
  }

  eliminarProducto(nombre: string): void {
    const confirmar = confirm('¿Estás seguro de eliminar este producto?');
    if (confirmar) {
      const clave = nombre.trim().toLowerCase();
      this.productService.deleteProduct(clave).subscribe({
        next: () => {
          this.mostrarMensaje('Producto eliminado correctamente.', 'success');
          this.cargarProductos();
        },
        error: err => {
          console.error(err);
          this.mostrarMensaje('Error al eliminar el producto.', 'danger');
        }
      });
    }
  }

  trackByNombre(index: number, item: Product): string {
    return item.nombre;
  }
}

