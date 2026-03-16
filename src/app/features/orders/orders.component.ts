import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">My Orders</h1>
      <div class="text-center py-12">
        <p class="text-gray-600 text-lg mb-6">No orders yet. Start shopping!</p>
        <a routerLink="/medicines" class="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition">
          Browse Medicines
        </a>
      </div>
    </div>
  `,
  styles: []
})
export class OrdersComponent {}
