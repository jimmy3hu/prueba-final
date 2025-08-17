import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from '../../../../core/services/product.service';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product!: Product;
  mensaje = '';

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  ngOnInit(): void {
    const nombre = this.route.snapshot.paramMap.get('id');
    if (nombre) {
      this.productService.getProductByNombre(nombre).subscribe({
        next: (data: Product) => (this.product = data),
        error: (err: any) => console.error('Error al cargar el producto', err)
      });
    }
  }

  agregarAlCarrito(): void {
    this.cartService.addToCart(this.product);
    this.mensaje = 'Producto añadido al carrito';
    setTimeout(() => (this.mensaje = ''), 2500);
  }
}

