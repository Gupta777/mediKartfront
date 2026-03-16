import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>
      <div class="bg-white rounded-lg shadow-md p-8">
        <p class="text-gray-600 mb-6">Checkout component coming soon with Razorpay integration and COD options.</p>
        <a routerLink="/cart" class="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition">
          Back to Cart
        </a>
      </div>
    </div>
  `,
  styles: []
})
export class CheckoutComponent {}
