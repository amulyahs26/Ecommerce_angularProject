import { Component } from '@angular/core';
import {
  OrderStorageService,
  StoredOrder,
} from '../../services/order-storage.service';
import { CartProduct } from '../../services/cart.service';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50">
      <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h2 class="text-2xl font-bold mb-6 text-center text-blue-600">Your Orders</h2>

        <div class="flex items-center justify-between mb-4" *ngIf="orders.length > 0">
          <span class="text-sm text-gray-600">Showing latest {{ selectedCount }} of {{ orders.length }}</span>
          <label class="text-sm text-gray-700 flex items-center gap-2">
            Range:
            <select [(ngModel)]="selectedCount" class="border rounded px-2 py-1 text-sm">
              <option *ngFor="let opt of displayCountOptions" [value]="opt">{{ opt }}</option>
              <option [value]="orders.length">All</option>
            </select>
          </label>
        </div>

        <div *ngIf="orders.length === 0" class="text-gray-500 text-center">No previous orders found.</div>
        <div *ngFor="let order of displayedOrders()" class="mb-6 border p-4 rounded-xl shadow">
          <div class="font-bold mb-2 text-blue-500">Order Date: {{ order.date | date:'short' }}</div>
          <div *ngIf="order.userSummary" class="mb-2 p-2 rounded bg-slate-50 flex flex-col gap-1">
            <span class="font-semibold text-blue-600">User: {{ order.userSummary.username }}</span>
            <span class="text-xs text-gray-500">Email: {{ order.userSummary.email || 'Not provided' }}</span>
            <span class="text-xs text-gray-500">Address: {{ order.userSummary.address || 'Not provided' }}</span>
            <span class="text-xs text-gray-500">Contact: {{ order.userSummary.contact || 'Not provided' }}</span>
          </div>
          <div class="divide-y">
            <div *ngFor="let item of order.items" class="py-2 flex justify-between items-center">
              <span class="font-semibold">{{ item.product.title }}</span>
              <span class="text-gray-600">Qty: {{ item.quantity }}</span>
              <span class="text-green-600 font-bold">{{ item.product.price | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
          </div>
          <div class="mt-3 flex items-center justify-between font-semibold text-blue-700">
            <span>Total</span>
            <span>{{ order.total | currency:'USD':'symbol':'1.2-2' }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ['']
})
export class OrdersComponent {
  orders: StoredOrder[] = [];
  user: any = null;
  displayCountOptions = [5, 10, 20];
  selectedCount = 5;

  constructor(private orderStorage: OrderStorageService) {
    this.orders = this.orderStorage.getOrders().sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return db - da; // newest first
    });
    const u = localStorage.getItem('currentUser');
    if (u) {
      try {
        this.user = JSON.parse(u);
      } catch {}
    }
  }

  displayedOrders() {
    return this.orders.slice(0, this.selectedCount);
  }
}
