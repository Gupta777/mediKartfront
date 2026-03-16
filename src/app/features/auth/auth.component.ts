import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <h1 class="text-3xl font-bold text-center mb-2 text-gray-900">MediKartX</h1>
        <p class="text-center text-gray-600 mb-8">Welcome to Your Pharmacy</p>

        <div *ngIf="!otpSent" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
            <input 
              type="tel" 
              [(ngModel)]="mobileNumber" 
              placeholder="Enter your mobile number"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
          </div>
          <button 
            (click)="requestOtp()" 
            [disabled]="loading"
            class="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? 'Sending...' : 'Send OTP' }}
          </button>
          <p class="text-xs text-gray-500 text-center">We'll send a one-time password to your mobile number</p>
        </div>

        <div *ngIf="otpSent" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
            <input 
              type="text" 
              [(ngModel)]="otp" 
              placeholder="Enter 6-digit OTP"
              maxlength="6"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-center text-lg tracking-widest"
            />
          </div>
          <button 
            (click)="verifyOtp()" 
            [disabled]="loading"
            class="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ loading ? 'Verifying...' : 'Verify OTP' }}
          </button>
          <button 
            (click)="resetOtp()" 
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg transition"
          >
            Change Number
          </button>
        </div>

        <div *ngIf="error" class="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
          {{ error }}
        </div>

        <div *ngIf="successMessage" class="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
          {{ successMessage }}
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AuthComponent implements OnInit {
  mobileNumber = '';
  otp = '';
  otpSent = false;
  loading = false;
  error = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If already authenticated, redirect to medicines
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/medicines']);
    }
  }

  async requestOtp(): Promise<void> {
    if (!this.mobileNumber || this.mobileNumber.length < 10) {
      this.error = 'Please enter a valid mobile number';
      return;
    }

    this.loading = true;
    this.error = '';
    this.successMessage = '';

    try {
      const success = await this.authService.requestOtp(this.mobileNumber);
      if (success) {
        this.otpSent = true;
        this.successMessage = 'OTP sent successfully! Check your mobile.';
      } else {
        this.error = 'Failed to send OTP. Please try again.';
      }
    } catch (err: any) {
      this.error = err.message || 'Error sending OTP';
    } finally {
      this.loading = false;
    }
  }

  async verifyOtp(): Promise<void> {
    if (!this.otp || this.otp.length !== 6) {
      this.error = 'Please enter a valid 6-digit OTP';
      return;
    }

    this.loading = true;
    this.error = '';
    this.successMessage = '';

    try {
      const success = await this.authService.verifyOtp(this.mobileNumber, this.otp);
      if (success) {
        this.successMessage = 'Login successful! Redirecting...';
        setTimeout(() => {
          this.router.navigate(['/medicines']);
        }, 1500);
      } else {
        this.error = 'Invalid OTP. Please try again.';
      }
    } catch (err: any) {
      this.error = err.message || 'Error verifying OTP';
    } finally {
      this.loading = false;
    }
  }

  resetOtp(): void {
    this.otpSent = false;
    this.otp = '';
    this.error = '';
    this.successMessage = '';
  }
}
