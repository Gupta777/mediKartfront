import { Injectable } from '@angular/core';
import axios, { AxiosInstance } from 'axios';
import { ApiResponse, AuthRequest, OtpVerifyRequest, AuthResponse, Medicine, Cart, Order, Coupon, PaymentTransaction } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private api: AxiosInstance;
  private baseUrl = 'https://127.0.0.1:5127/api';

  constructor() {
    this.api = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Add token to requests if available
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle errors globally
    this.api.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/auth';
        }
        return Promise.reject(error);
      }
    );
  }

  // ===== Auth Endpoints =====
  async requestOtp(payload: AuthRequest): Promise<ApiResponse<any>> {
    const response = await this.api.post('/auth/request-otp', payload);
    return response.data;
  }

  async verifyOtp(payload: OtpVerifyRequest): Promise<ApiResponse<AuthResponse>> {
    const response = await this.api.post('/auth/verify-otp', payload);
    return response.data;
  }

  // ===== Medicine Endpoints =====
  async getMedicines(skip = 0, take = 10): Promise<ApiResponse<Medicine[]>> {
    const response = await this.api.get(`/medicines?skip=${skip}&take=${take}`);
    return response.data;
  }

  async getMedicineById(id: number): Promise<ApiResponse<Medicine>> {
    const response = await this.api.get(`/medicines/${id}`);
    return response.data;
  }

  async searchMedicines(query: string): Promise<ApiResponse<Medicine[]>> {
    const response = await this.api.get(`/medicines/search?q=${query}`);
    return response.data;
  }

  // ===== Category Endpoints =====
  async getCategories(): Promise<ApiResponse<any[]>> {
    const response = await this.api.get('/categories');
    return response.data;
  }

  // ===== Cart Endpoints =====
  async getCart(): Promise<ApiResponse<Cart>> {
    const response = await this.api.get('/cart');
    return response.data;
  }

  async addToCart(medicineId: number, quantity: number): Promise<ApiResponse<Cart>> {
    const response = await this.api.post('/cart/add', { medicineId, quantity });
    return response.data;
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<ApiResponse<Cart>> {
    const response = await this.api.put(`/cart/items/${cartItemId}`, { quantity });
    return response.data;
  }

  async removeCartItem(cartItemId: number): Promise<ApiResponse<any>> {
    const response = await this.api.delete(`/cart/items/${cartItemId}`);
    return response.data;
  }

  async clearCart(): Promise<ApiResponse<any>> {
    const response = await this.api.delete('/cart/clear');
    return response.data;
  }

  // ===== Coupon Endpoints =====
  async applyCoupon(code: string, cartId?: number): Promise<ApiResponse<any>> {
    const response = await this.api.post('/coupons/apply', { code, cartId });
    return response.data;
  }

  async removeCoupon(couponId: number): Promise<ApiResponse<any>> {
    const response = await this.api.post(`/coupons/${couponId}/remove`, {});
    return response.data;
  }

  // ===== Order Endpoints =====
  async placeOrder(addressId: number, paymentMode: 'COD' | 'Prepaid'): Promise<ApiResponse<Order>> {
    const response = await this.api.post('/orders', { addressId, paymentMode });
    return response.data;
  }

  async getOrders(): Promise<ApiResponse<Order[]>> {
    const response = await this.api.get('/orders');
    return response.data;
  }

  async getOrderById(id: number): Promise<ApiResponse<Order>> {
    const response = await this.api.get(`/orders/${id}`);
    return response.data;
  }

  // ===== Payment Endpoints =====
  async createRazorpayOrder(orderId: number): Promise<ApiResponse<any>> {
    const response = await this.api.post('/payments/razorpay/create-order', { orderId });
    return response.data;
  }

  async confirmRazorpayPayment(orderId: number, paymentData: any): Promise<ApiResponse<PaymentTransaction>> {
    const response = await this.api.post('/payments/razorpay/confirm', { orderId, ...paymentData });
    return response.data;
  }

  async getPaymentStatus(transactionId: number): Promise<ApiResponse<PaymentTransaction>> {
    const response = await this.api.get(`/payments/${transactionId}/status`);
    return response.data;
  }

  // ===== Admin Endpoints =====
  async getAdminDashboard(): Promise<ApiResponse<any>> {
    const response = await this.api.get('/admin/dashboard');
    return response.data;
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  clearToken(): void {
    localStorage.removeItem('token');
  }
}
