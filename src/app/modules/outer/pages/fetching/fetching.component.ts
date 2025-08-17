import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService, Product } from '../../../../core/services/product.service';

@Component({
  selector: 'app-fetching',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './fetching.component.html',
  styleUrls: ['./fetching.component.css'] // <-- corregido aquí
})
export class FetchingComponent implements OnInit {
  producto: Product = this.crearProductoVacio();
  productosRegistrados: Product[] = [];

  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' = 'success';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.obtenerProductos();
  }

  guardarProducto(): void {
    const productoNuevo = { ...this.producto };

    this.productService.createProduct(productoNuevo).subscribe({
      next: () => {
        this.mostrarMensaje('Producto agregado exitosamente.', 'success');
        this.producto = this.crearProductoVacio();
        this.obtenerProductos();
      },
      error: err => {
        console.error(err);
        this.mostrarMensaje('Error al guardar el producto.', 'danger');
      }
    });
  }

  obtenerProductos(): void {
    this.productService.getProducts().subscribe({
      next: data => (this.productosRegistrados = data),
      error: err => console.error('Error al cargar productos:', err)
    });
  }

  mostrarMensaje(mensaje: string, tipo: 'success' | 'danger' = 'success'): void {
    this.mensaje = mensaje;
    this.tipoMensaje = tipo;
    setTimeout(() => (this.mensaje = ''), 3000);
  }

  trackByNombre(index: number, item: Product): string {
    return item.nombre;
  }

  private crearProductoVacio(): Product {
    return {
      nombre: '',
      categoria: '',
      stock: 0,
      precioUnitario: 0,
      proveedor: '',
      fechaIngreso: ''
    };
  }
}
