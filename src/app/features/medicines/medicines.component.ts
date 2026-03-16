import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services';
import { CartService } from '../../core/services';
import { Medicine } from '../../core/models';

@Component({
  selector: 'app-medicines',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Browse Medicines</h1>
        <div class="flex gap-4">
          <input 
            type="text" 
            [(ngModel)]="searchQuery"
            placeholder="Search medicines..."
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button 
            (click)="search()"
            class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
          >
            Search
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="text-center py-12">
        <div class="inline-block animate-spin">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
        </div>
        <p class="mt-2 text-gray-600">Loading medicines...</p>
      </div>

      <!-- Error -->
      <div *ngIf="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <!-- Medicines Grid -->
      <div *ngIf="!loading && medicines.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let medicine of medicines" class="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
          <div class="bg-gradient-to-r from-green-100 to-blue-100 h-32 flex items-center justify-center">
            <span class="text-4xl">💊</span>
          </div>
          <div class="p-4">
            <h3 class="font-bold text-gray-900 text-sm mb-1">{{ medicine.name }}</h3>
            <p class="text-xs text-gray-600 mb-2">{{ medicine.strength }}</p>
            <p class="text-xs text-gray-600 mb-3">{{ medicine.dosageForm }} • {{ medicine.packSize }}</p>
            
            <div class="flex items-baseline gap-2 mb-3">
              <span class="text-lg font-bold text-green-600">₹{{ medicine.sellingPrice }}</span>
              <span class="text-xs text-gray-500 line-through">₹{{ medicine.mrp }}</span>
            </div>

            <div *ngIf="medicine.discountPercent" class="bg-red-100 text-red-700 text-xs px-2 py-1 rounded mb-3">
              {{ medicine.discountPercent }}% OFF
            </div>

            <div class="flex gap-2">
              <button 
                (click)="addToCart(medicine)"
                class="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 rounded transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- No results -->
      <div *ngIf="!loading && medicines.length === 0" class="text-center py-12">
        <p class="text-gray-600 text-lg">No medicines found</p>
      </div>

      <!-- Pagination -->
      <div *ngIf="!loading && medicines.length > 0" class="flex justify-center gap-4 mt-8">
        <button 
          (click)="previousPage()"
          [disabled]="skip === 0"
          class="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Previous
        </button>
        <span class="px-4 py-2 text-gray-700">Page {{ currentPage }}</span>
        <button 
          (click)="nextPage()"
          class="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg transition"
        >
          Next
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];
  loading = false;
  error = '';
  searchQuery = '';
  skip = 0;
  take = 12;
  currentPage = 1;

  constructor(
    private api: ApiService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  async loadMedicines(): Promise<void> {
    this.loading = true;
    this.error = '';

    try {
      const response = await this.api.getMedicines(this.skip, this.take);
      if (response.success && response.data) {
        this.medicines = response.data;
      } else {
        this.error = response.message || 'Failed to load medicines';
      }
    } catch (err: any) {
      this.error = err.message || 'Error loading medicines. Please check backend connection.';
      console.error('API Error:', err);
    } finally {
      this.loading = false;
    }
  }

  async search(): Promise<void> {
    if (!this.searchQuery.trim()) {
      this.skip = 0;
      this.currentPage = 1;
      await this.loadMedicines();
      return;
    }

    this.loading = true;
    this.error = '';

    try {
      const response = await this.api.searchMedicines(this.searchQuery);
      if (response.success && response.data) {
        this.medicines = response.data;
      } else {
        this.error = 'No results found';
      }
    } catch (err: any) {
      this.error = err.message || 'Search failed';
    } finally {
      this.loading = false;
    }
  }

  async addToCart(medicine: Medicine): Promise<void> {
    const success = await this.cartService.addToCart(medicine.medicineId, 1);
    if (success) {
      alert(`${medicine.name} added to cart!`);
    } else {
      alert('Failed to add to cart');
    }
  }

  previousPage(): void {
    this.skip = Math.max(0, this.skip - this.take);
    this.currentPage = Math.max(1, this.currentPage - 1);
    this.loadMedicines();
  }

  nextPage(): void {
    this.skip += this.take;
    this.currentPage++;
    this.loadMedicines();
  }
}
