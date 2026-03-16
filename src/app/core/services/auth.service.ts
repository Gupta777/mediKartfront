import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { User, AuthRequest, OtpVerifyRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private api: ApiService) {}

  async requestOtp(mobileNumber: string): Promise<boolean> {
    try {
      const response = await this.api.requestOtp({ mobileNumber });
      return response.success;
    } catch (error) {
      console.error('Error requesting OTP:', error);
      return false;
    }
  }

  async verifyOtp(mobileNumber: string, otp: string): Promise<boolean> {
    try {
      const response = await this.api.verifyOtp({ mobileNumber, otp });
      if (response.success && response.data) {
        this.api.setToken(response.data.token);
        this.currentUserSubject.next(response.data.user);
        this.isAuthenticatedSubject.next(true);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      return false;
    }
  }

  logout(): void {
    this.api.clearToken();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
}
