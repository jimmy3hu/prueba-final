import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-floating-cart-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floating-cart-button.component.html',
  styleUrls: ['./floating-cart-button.component.css']
})
export class FloatingCartButtonComponent implements OnInit {
  count = 0;
  private cartService = inject(CartService);
  private router = inject(Router);

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.count = items.length;
    });
  }

  goToCart() {
    this.router.navigate(['/carrito']);
  }
}
