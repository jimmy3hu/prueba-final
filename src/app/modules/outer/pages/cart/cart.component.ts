import { Component } from "@angular/core";


// Define the ItemCart interface (update fields as needed)
interface ItemCart {
    // example fields
    id: number;
    name: string;
    quantity: number;
    price: number;
}
@Component({
    selector: "app-cart",
    standalone: true,
    imports: [],
    templateUrl: "./cart.component.html",
    styleUrl: "./cart.component.css" ,
    })
export class CartComponent {
    listaritemsCart: ItemCart[] | undefined;

    ngOnInit() : void {
        if (typeof window !== 'undefined') {
            let cartStorage = localStorage.getItem('cart') as string;
            let cart = JSON.parse(cartStorage);
            this.listaritemsCart = cart
        }
    }
    vaciarCart() {
        if (typeof window !== 'undefined') {
            localStorage.clear ();
        }
        this.listaritemsCart = [];
        }
    aumentarUno(id: number) {
      if (typeof window !== 'undefined') {
        let cartStorage = localStorage.getItem('cart') as string;
        let cart = JSON.parse(cartStorage);
        let index = cart.findIndex((item: any) => item.id === id);
        if (index !== -1) {
          cart[index].quantity = Number(cart[index].quantity) + 1;
          localStorage.setItem('cart', JSON.stringify(cart));
          this.listaritemsCart = cart;
        }
      }
    }

    eliminarUno(id: number) {
      if (typeof window !== 'undefined') {
        let cartStorage = localStorage.getItem('cart') as string;
        let cart = JSON.parse(cartStorage);
        let index = cart.findIndex((item: any) => item.id === id);
        if (index !== -1) {
          if (cart[index].quantity > 1) {
            cart[index].quantity = Number(cart[index].quantity) - 1;
          } else {
            cart.splice(index, 1);
          }
          localStorage.setItem('cart', JSON.stringify(cart));
          this.listaritemsCart = cart;
        }
      }
    }
}