import { Component, computed, inject } from '@angular/core';
import { CartService, CartProduct } from '../../../services/cart.service';
import { OrderStorageService } from '../../../services/order-storage.service';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../../components/button/button.component';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';

import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-order-summary',
  imports: [CommonModule, PrimaryButtonComponent],
  template: `
    <div class="bg-slate-100 p-6 rounded-xl shadow-xl border relative">
      <h2 class="text-2xl">Order Summary</h2>
      <div *ngIf="user" class="mb-4 p-4 rounded bg-white shadow flex flex-col gap-1">
        <span class="font-semibold text-blue-600">User: {{ user.username }}</span>
        <span class="text-xs text-gray-500">Email: {{ user.email || 'Not provided' }}</span>
        <span class="text-xs text-gray-500">Address: {{ user.address || 'Not provided' }}</span>
        <span class="text-xs text-gray-500">Contact: {{ user.contact || 'Not provided' }}</span>
      </div>
      <div class="flex flex-col gap-4">
        <div class="flex gap-4 items-center">
          <span class="text-lg">Total</span>
          <span class="text-lg font-bold">{{ '$ ' + total() }}</span>
        </div>
        <app-primary-button label="Proceed to checkout" (btnClicked)="proceedToCheckout()" />
      </div>
    </div>

    <ng-container *ngIf="showAuthPopup">
      <div class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm text-center">
          <h2 class="text-2xl font-bold mb-6 text-blue-600">Login Required</h2>
          <p class="mb-6 text-gray-600">You must be logged in to place an order.</p>
          <button (click)="goToLogin()" class="bg-blue-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-600 transition">Login</button>
        </div>
      </div>
    </ng-container>

    <ng-container *ngIf="showSummary">
      <div class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
        <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-xl flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-bold text-blue-600">Confirm your order</h3>
            <button (click)="closeSummary()" class="text-sm text-gray-500 hover:text-gray-700">Close</button>
          </div>

          <div *ngIf="user" class="p-3 rounded border bg-slate-50 flex flex-col gap-1">
            <span class="font-semibold text-blue-600">User: {{ user.username }}</span>
            <span class="text-xs text-gray-500">Email: {{ user.email || 'Not provided' }}</span>
            <span class="text-xs text-gray-500">Address: {{ user.address || 'Not provided' }}</span>
            <span class="text-xs text-gray-500">Contact: {{ user.contact || 'Not provided' }}</span>
          </div>

          <div class="max-h-64 overflow-y-auto divide-y">
            <div *ngFor="let item of cartService.cart()" class="py-2 flex justify-between items-center">
              <div class="flex flex-col">
                <span class="font-semibold">{{ item.product.title }}</span>
                <span class="text-xs text-gray-500">Qty: {{ item.quantity }}</span>
              </div>
              <span class="text-green-600 font-bold">{{ '$ ' + (item.product.price * item.quantity) }}</span>
            </div>
          </div>

          <div class="flex items-center justify-between font-semibold text-lg">
            <span>Total</span>
            <span>{{ '$ ' + total() }}</span>
          </div>

          <button
            (click)="placeOrder()"
            class="bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </ng-container>
  `,
  styles: ``,
})
export class OrderSummaryComponent {
  cartService = inject(CartService);
  orderStorage = inject(OrderStorageService);
  router = inject(Router);
  user: any = null;
  showAuthPopup = false;
  showSummary = false;

  constructor() {
    const u = localStorage.getItem('currentUser');
    if (u) {
      try {
        this.user = JSON.parse(u);
      } catch {}
    }
  }

  total = computed(() => {
    let total = 0;
    for (const cp of this.cartService.cart()) {
      total += cp.product.price * cp.quantity;
    }
    return total;
  });

  proceedToCheckout() {
    if (!this.user) {
      this.showAuthPopup = true;
      return;
    }
    if (this.cartService.cart().length === 0) return;
    this.showSummary = true;
  }

  goToLogin() {
    this.showAuthPopup = false;
    this.router.navigate(['/login']);
  }

  closeSummary() {
    this.showSummary = false;
  }

  placeOrder() {
    if (!this.user) return;
    this.orderStorage.saveOrder(this.cartService.cart(), this.total());
    this.cartService.checkout();
    this.showSummary = false;
    this.router.navigate(['/orders']);
  }
}
