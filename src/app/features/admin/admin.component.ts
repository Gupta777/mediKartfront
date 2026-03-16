import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
      <div class="bg-white rounded-lg shadow-md p-8">
        <p class="text-gray-600 mb-6">Admin dashboard component coming soon.</p>
        <a routerLink="/medicines" class="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition">
          Back to Home
        </a>
      </div>
    </div>
  `,
  styles: []
})
export class AdminComponent {}
