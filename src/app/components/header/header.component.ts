import { Component, computed, effect, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PrimaryButtonComponent } from '../primary-button/primary-button.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [PrimaryButtonComponent, RouterLink, CommonModule],
  template: `
    <header class="bg-slate-100 px-6 py-4 shadow-md">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div class="flex items-center gap-6">
          <a [routerLink]="['/']" class="text-2xl font-bold text-blue-700">My Store</a>
          <app-primary-button label="{{ cartLabel() }}" routerLink="/cart" />
        </div>
        <nav class="flex gap-6 items-center justify-center">
          <a *ngIf="isLoggedIn" [routerLink]="['/cart']" class="text-blue-600 font-medium hover:underline">Cart</a>
          <a *ngIf="isLoggedIn" [routerLink]="['/orders']" class="text-blue-600 font-medium hover:underline">Orders</a>
          <a *ngIf="!isLoggedIn" [routerLink]="['/login']" class="text-blue-600 font-medium hover:underline">Login</a>
          <a *ngIf="!isLoggedIn" [routerLink]="['/signup']" class="text-blue-600 font-medium hover:underline">Signup</a>
          <button *ngIf="isLoggedIn" (click)="logout()" class="text-red-500 font-medium hover:underline">Logout</button>
        </nav>
        <div *ngIf="isLoggedIn" class="flex flex-col items-end">
          <span class="text-gray-700 font-semibold">Welcome, {{ username }}</span>
          <span class="text-xs text-gray-500">Address: {{ address }}</span>
          <span class="text-xs text-gray-500">Email: {{ email }}</span>
          <a [routerLink]="['/profile']" class="text-blue-500 text-xs mt-1 hover:underline">Edit Profile</a>
        </div>
      </div>
    </header>
  `,
  styles: ``,
})
export class HeaderComponent {
  cartService = inject(CartService);
  auth = inject(AuthService);
  router = inject(Router);
  username = '';
  address = '';
  email = '';
  isLoggedIn = computed(() => this.auth.isLoggedIn());

  cartLabel = computed(() => `Cart (${this.cartService.cart().length})`);

  constructor() {
    effect(() => {
      const u = this.auth.currentUser();
      if (u) {
        this.username = u.username;
        this.address = u.address || 'N/A';
        this.email = u.email || 'N/A';
      } else {
        this.username = '';
        this.address = '';
        this.email = '';
      }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
