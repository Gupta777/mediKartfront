import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Cart, CartItem } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  public cart$ = this.cartSubject.asObservable();

  private cartCountSubject = new BehaviorSubject<number>(0);
  public cartCount$ = this.cartCountSubject.asObservable();

  constructor(private api: ApiService) {
    this.loadCart();
  }

  async loadCart(): Promise<void> {
    try {
      const response = await this.api.getCart();
      if (response.success && response.data) {
        this.cartSubject.next(response.data);
        this.updateCartCount();
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  }

  async addToCart(medicineId: number, quantity: number): Promise<boolean> {
    try {
      const response = await this.api.addToCart(medicineId, quantity);
      if (response.success && response.data) {
        this.cartSubject.next(response.data);
        this.updateCartCount();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return false;
    }
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<boolean> {
    try {
      const response = await this.api.updateCartItem(cartItemId, quantity);
      if (response.success && response.data) {
        this.cartSubject.next(response.data);
        this.updateCartCount();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating cart item:', error);
      return false;
    }
  }

  async removeCartItem(cartItemId: number): Promise<boolean> {
    try {
      const response = await this.api.removeCartItem(cartItemId);
      if (response.success) {
        await this.loadCart();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error removing cart item:', error);
      return false;
    }
  }

  async clearCart(): Promise<boolean> {
    try {
      const response = await this.api.clearCart();
      if (response.success) {
        this.cartSubject.next(null);
        this.cartCountSubject.next(0);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error clearing cart:', error);
      return false;
    }
  }

  getCartTotal(): number {
    const cart = this.cartSubject.value;
    if (!cart || !cart.cartItems) return 0;
    return cart.cartItems.reduce((total, item) => total + (item.medicine?.sellingPrice || 0) * item.quantity, 0);
  }

  private updateCartCount(): void {
    const cart = this.cartSubject.value;
    const count = cart?.cartItems?.length || 0;
    this.cartCountSubject.next(count);
  }
}
