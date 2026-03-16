import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services';
import { Cart } from '../../core/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div *ngIf="cart && cart.cartItems && cart.cartItems.length > 0; else emptyCart" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <div *ngFor="let item of cart.cartItems" class="bg-white rounded-lg shadow-md p-6 flex gap-4">
            <div class="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
              💊
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-gray-900">{{ item.medicine?.name }}</h3>
              <p class="text-sm text-gray-600">{{ item.medicine?.strength }} • {{ item.medicine?.dosageForm }}</p>
              <div class="mt-2 flex items-center gap-4">
                <button 
                  (click)="decreaseQuantity(item)"
                  class="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
                >
                  −
                </button>
                <span class="font-semibold">{{ item.quantity }}</span>
                <button 
                  (click)="increaseQuantity(item)"
                  class="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
                >
                  +
                </button>
                <button 
                  (click)="removeItem(item)"
                  class="ml-auto text-red-600 hover:text-red-700 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            </div>
            <div class="text-right">
              <p class="font-bold text-lg text-green-600">₹{{ (item.medicine?.sellingPrice || 0) * item.quantity }}</p>
              <p class="text-xs text-gray-600">₹{{ item.medicine?.sellingPrice }} each</p>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="bg-white rounded-lg shadow-md p-6 h-fit sticky top-20">
          <h2 class="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
          
          <div class="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div class="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>₹{{ getSubtotal() }}</span>
            </div>
            <div class="flex justify-between text-gray-700">
              <span>Delivery</span>
              <span class="text-green-600 font-semibold">FREE</span>
            </div>
            <div class="flex justify-between text-gray-700">
              <span>Tax (est.)</span>
              <span>₹{{ getTax() }}</span>
            </div>
          </div>

          <div class="flex justify-between text-xl font-bold text-gray-900 mb-6">
            <span>Total</span>
            <span>₹{{ getTotal() }}</span>
          </div>

          <button 
            routerLink="/checkout"
            class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition"
          >
            Proceed to Checkout
          </button>

          <button 
            routerLink="/medicines"
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 rounded-lg transition mt-2"
          >
            Continue Shopping
          </button>

          <button 
            (click)="clearCart()"
            class="w-full bg-red-100 hover:bg-red-200 text-red-700 font-semibold py-2 rounded-lg transition mt-4"
          >
            Clear Cart
          </button>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="text-center py-16">
          <div class="text-6xl mb-4">🛒</div>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p class="text-gray-600 mb-6">Add some medicines to get started!</p>
          <a routerLink="/medicines" class="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition">
            Browse Medicines
          </a>
        </div>
      </ng-template>
    </div>
  `,
  styles: []
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(cart => {
      this.cart = cart;
    });
  }

  getSubtotal(): number {
    if (!this.cart?.cartItems) return 0;
    return this.cart.cartItems.reduce((sum, item) => sum + ((item.medicine?.sellingPrice || 0) * item.quantity), 0);
  }

  getTax(): number {
    return Math.round(this.getSubtotal() * 0.12); // 12% GST
  }

  getTotal(): number {
    return this.getSubtotal() + this.getTax();
  }

  async increaseQuantity(item: any): Promise<void> {
    await this.cartService.updateCartItem(item.cartItemId, item.quantity + 1);
  }

  async decreaseQuantity(item: any): Promise<void> {
    if (item.quantity > 1) {
      await this.cartService.updateCartItem(item.cartItemId, item.quantity - 1);
    }
  }

  async removeItem(item: any): Promise<void> {
    await this.cartService.removeCartItem(item.cartItemId);
  }

  async clearCart(): Promise<void> {
    if (confirm('Are you sure you want to clear your cart?')) {
      await this.cartService.clearCart();
    }
  }
}
