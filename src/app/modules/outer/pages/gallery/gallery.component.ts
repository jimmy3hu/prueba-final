import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filtrarYOrdenar } from './filtro-utils';

interface itemcart {
  idProducto: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  products = [
    {
      id: 1,
      title: 'Chompa Verde Oscuro',
      description: 'Chompa de color verde oscuro, perfecta para mantenerte abrigado y a la moda.',
      category: 'Ropa',
      price: 89.99,
      discountPercentage: 15,
      rating: 4.5,
      stock: 50,
      tags: ['ropa', 'chompa'],
      brand: 'Marca A',
      sku: 'ROP-MARCA-A-001',
      weight: 500,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/850158-500-auto?v=638731227856230000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/850158-500-auto?v=638731227856230000&width=500&height=auto'
    },
    {
      id: 2,
      title: 'Casaca Blanca',
      description: 'Casaca blanca, ideal para combinar con cualquier outfit.',
      category: 'Ropa',
      price: 99.99,
      discountPercentage: 10,
      rating: 4.2,
      stock: 30,
      tags: ['ropa', 'casaca'],
      brand: 'Marca B',
      sku: 'ROP-MARCA-B-002',
      weight: 600,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/827108-500-auto?v=638731061017600000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/827108-500-auto?v=638731061017600000&width=500&height=auto'
    },
    {
      id: 3,
      title: 'Blusa Crema con Rayas Rojas',
      description: 'Blusa de color crema con rayas rojas, perfecta para un look casual.',
      category: 'Ropa',
      price: 69.99,
      discountPercentage: 5,
      rating: 4.0,
      stock: 25,
      tags: ['ropa', 'blusa'],
      brand: 'Marca C',
      sku: 'ROP-MARCA-C-003',
      weight: 300,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/833185-500-auto?v=638731102839100000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/833185-500-auto?v=638731102839100000&width=500&height=auto'
    },
    {
      id: 4,
      title: 'Camisa Verde Estampada',
      description: 'Camisa verde con estampado, ideal para ocasiones informales.',
      category: 'Ropa',
      price: 79.99,
      discountPercentage: 12,
      rating: 4.3,
      stock: 40,
      tags: ['ropa', 'camisa'],
      brand: 'Marca D',
      sku: 'ROP-MARCA-D-004',
      weight: 400,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/846320-500-auto?v=638731196142200000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/846320-500-auto?v=638731196142200000&width=500&height=auto'
    },
    {
      id: 5,
      title: 'Jean Azul',
      description: 'Jean azul clásico, un básico en cualquier guardarropa.',
      category: 'Ropa',
      price: 89.99,
      discountPercentage: 15,
      rating: 4.5,
      stock: 20,
      tags: ['ropa', 'jean'],
      brand: 'Marca E',
      sku: 'ROP-MARCA-E-005',
      weight: 700,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/869772-500-auto?v=638731573686400000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/869772-500-auto?v=638731573686400000&width=500&height=auto'
    },
    {
      id: 6,
      title: 'Camisa Manga Corta Blanca',
      description: 'Camisa blanca de manga corta, ideal para climas cálidos.',
      category: 'Ropa',
      price: 59.99,
      discountPercentage: 10,
      rating: 4.1,
      stock: 35,
      tags: ['ropa', 'camisa'],
      brand: 'Marca F',
      sku: 'ROP-MARCA-F-006',
      weight: 250,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/898342-500-auto?v=638820841780230000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/898342-500-auto?v=638820841780230000&width=500&height=auto'
    },
    {
      id: 7,
      title: 'Polo Magenta Manga Corta Cuello Redondo',
      description: 'Polo magenta de manga corta, cómodo y versátil.',
      category: 'Ropa',
      price: 39.99,
      discountPercentage: 5,
      rating: 4.0,
      stock: 50,
      tags: ['ropa', 'polo'],
      brand: 'Marca G',
      sku: 'ROP-MARCA-G-007',
      weight: 200,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/857619-500-auto?v=638731274844300000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/857619-500-auto?v=638731274844300000&width=500&height=auto'
    },
    {
      id: 8,
      title: 'Chompa Negra con Botones',
      description: 'Chompa negra con botones, elegante y cómoda.',
      category: 'Ropa',
      price: 99.99,
      discountPercentage: 15,
      rating: 4.6,
      stock: 30,
      tags: ['ropa', 'chompa'],
      brand: 'Marca H',
      sku: 'ROP-MARCA-H-008',
      weight: 500,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/833515-500-auto?v=638731105291700000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/833515-500-auto?v=638731105291700000&width=500&height=auto'
    },
    {
      id: 9,
      title: 'Polo Negro Manga Larga',
      description: 'Polo negro de manga larga, básico y esencial.',
      category: 'Ropa',
      price: 49.99,
      discountPercentage: 10,
      rating: 4.4,
      stock: 45,
      tags: ['ropa', 'polo'],
      brand: 'Marca I',
      sku: 'ROP-MARCA-I-009',
      weight: 300,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/855759-500-auto?v=638731262939230000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/855759-500-auto?v=638731262939230000&width=500&height=auto'
    },
    {
      id: 10,
      title: 'Chompa a Rayas',
      description: 'Chompa a rayas, perfecta para un look casual y moderno.',
      category: 'Ropa',
      price: 89.99,
      discountPercentage: 20,
      rating: 4.3,
      stock: 20,
      tags: ['ropa', 'chompa'],
      brand: 'Marca J',
      sku: 'ROP-MARCA-J-010',
      weight: 500,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/846498-500-auto?v=638731197295870000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/846498-500-auto?v=638731197295870000&width=500&height=auto'
    },
    {
      id: 11,
      title: 'Casaca Roja',
      description: 'Casaca roja, ideal para el invierno.',
      category: 'Ropa',
      price: 129.99,
      discountPercentage: 15,
      rating: 4.5,
      stock: 15,
      tags: ['ropa', 'casaca'],
      brand: 'Marca K',
      sku: 'ROP-MARCA-K-011',
      weight: 800,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/897904-500-auto?v=638820833198700000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/897904-500-auto?v=638820833198700000&width=500&height=auto'
    },
    {
      id: 12,
      title: 'Polover a Rayas',
      description: 'Polover a rayas, cómodo y elegante.',
      category: 'Ropa',
      price: 79.99,
      discountPercentage: 10,
      rating: 4.2,
      stock: 30,
      tags: ['ropa', 'polover'],
      brand: 'Marca L',
      sku: 'ROP-MARCA-L-012',
      weight: 600,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/837068-500-auto?v=638731128703170000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/837068-500-auto?v=638731128703170000&width=500&height=auto'
    },
    {
      id: 13,
      title: 'Casaca Gris Estampada',
      description: 'Casaca gris con estampado, ideal para un look moderno.',
      category: 'Ropa',
      price: 109.99,
      discountPercentage: 15,
      rating: 4.4,
      stock: 25,
      tags: ['ropa', 'casaca'],
      brand: 'Marca M',
      sku: 'ROP-MARCA-M-013',
      weight: 700,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/848946-500-auto?v=638731220235400000&width=500&height=auto&aspect=true'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/848946-500-auto?v=638731220235400000&width=500&height=auto'
    },
    {
      id: 14,
      title: 'Camiseta Rosada Manga Larga',
      description: 'Camiseta rosada de manga larga, cómoda y fresca.',
      category: 'Ropa',
      price: 49.99,
      discountPercentage: 5,
      rating: 4.1,
      stock: 40,
      tags: ['ropa', 'camiseta'],
      brand: 'Marca N',
      sku: 'ROP-MARCA-N-014',
      weight: 250,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/826649-500-auto?v=638731057662970000&width=500&height=auto'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/826649-500-auto?v=638731057662970000&width=500&height=auto'
    },
        {
      id: 15,
      title: 'Chaleco Celeste Claro',
      description: 'Chaleco celeste claro, ideal para combinar con tus outfits.',
      category: 'Ropa',
      price: 59.99,
      discountPercentage: 10,
      rating: 4.3,
      stock: 30,
      tags: ['ropa', 'chaleco'],
      brand: 'Marca O',
      sku: 'ROP-MARCA-O-015',
      weight: 300,
      dimensions: { width: 30, height: 40, depth: 1 },
      warrantyInformation: '30 días de garantía',
      shippingInformation: 'Envío en 3-5 días hábiles',
      availabilityStatus: 'En Stock',
      returnPolicy: 'Política de devolución de 30 días',
      minimumOrderQuantity: 1,
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/807665-500-auto?v=638730930789330000&width=500&height=auto'],
      thumbnail: 'https://tommyperu.vtexassets.com/arquivos/ids/807665-500-auto?v=638730930789330000&width=500&height=auto'
    }];
    
    mensaje: string = '';

    agregarCart(item: any) {
      let icart = {
        id: item.id,
        name: item.title,
        price: item.price,
        quantity: 1,
      }
      if (typeof window !== 'undefined') {
        if (localStorage.getItem('cart') === null) {  
          let cart: any[] = [];
          cart.push(icart);
          localStorage.setItem('cart', JSON.stringify(cart));
        } else {
          let cartStorage = localStorage.getItem('cart') as string;
          let cart = JSON.parse(cartStorage);
          let index = -1;
          for (let i = 0; i < cart.length; i++) {
            let item = cart[i];
            if(icart.id === item.id) {
              index = i;
              break;
            }
          }
          if (index === -1) {
            cart.push(icart);
            localStorage.setItem('cart', JSON.stringify(cart));
          } else {
            let itemcart = cart[index];
            itemcart.quantity = Number(itemcart.quantity) + 1;
            cart[index] = itemcart;
            localStorage.setItem('cart', JSON.stringify(cart));
          }
        }
        this.mensaje = '¡Producto agregado al carrito!';
        setTimeout(() => this.mensaje = '', 2000);
      }
    }

  // Filtros y ordenamiento

  categorias: string[] = [];
  filtros = {
    texto: '',
    categoria: '',
    orden: ''
  };

  ngOnInit(): void {
    this.categorias = [...new Set(this.products.map(p => p.category))];
  }

  get productosFiltrados() {
    return filtrarYOrdenar(this.products, this.filtros);
  }

  onBuscar(valor: string) {
    this.filtros.texto = valor;
  }

  onSeleccionarCategoria(cat: string) {
    this.filtros.categoria = cat;
  }

  onOrdenar(tipo: string) {
    this.filtros.orden = tipo;
  }
}