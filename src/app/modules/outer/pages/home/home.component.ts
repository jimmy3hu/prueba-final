import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserProfileComponent } from '../../components/user-profile/user-profile.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
  
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  productosTop = [
    {
      id: 1,
      title: 'Casaca Blanca',
      price: 189.99,
      category: 'Abrigos',
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/827108-500-auto?v=638731061017600000&width=500&height=auto&aspect=true']
    },
    {
      id: 2,
      title: 'Jean Azul',
      price: 129.99,
      category: 'Pantalones',
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/869772-500-auto?v=638731573686400000&width=500&height=auto&aspect=true']
    },
    {
      id: 3,
      title: 'Chaleco Celeste Claro',
      price: 149.99,
      category: 'Chalecos',
      images: ['https://tommyperu.vtexassets.com/arquivos/ids/807665-500-auto?v=638730930789330000&width=500&height=auto&aspect=true']
    }
  ];
}



