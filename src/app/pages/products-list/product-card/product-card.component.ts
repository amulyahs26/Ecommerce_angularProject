import { Component, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../products-list.component';
import { CartService } from '../../../services/cart.service';
import { PrimaryButtonComponent } from '../../../components/primary-button/primary-button.component';
import { InventoryService } from '../../../services/inventory.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, PrimaryButtonComponent],
  template: `
    <div
      class="bg-white shadow-md border rounded-xl p-6 flex flex-col gap-6 relative hover:shadow-lg transition cursor-pointer"
      (click)="openDetails()"
    >
      <div class="mx-auto w-full h-48 overflow-hidden rounded-lg">
        <img
          [src]="product().image"
          class="w-full h-full object-cover transition-transform duration-200 ease-out hover:scale-105"
        />
      </div>
      <div class="flex flex-col">
        <span class="text-md font-bold">{{ product().title }}</span>
        <span class="text-sm"> {{ '$' + product().price }}</span>
        <app-primary-button
          (btnClicked)="addToCart($event)"
          class="mt-3"
          label="Add to Cart"
        />
      </div>

      <span
        class="absolute top-2 right-3 text-sm font-bold"
        [class]="product().stock ? 'text-green-500' : 'text-red-500'"
      >
        @if (product().stock) {
        {{ product().stock }} left } @else { Out of stock }
      </span>

      @if (isAdmin) {
      <div class="mt-2 flex items-center gap-2">
        <span class="text-xs font-semibold text-gray-500">Admin stock control</span>
        <button
          type="button"
          class="px-2 py-1 bg-slate-200 rounded hover:bg-slate-300"
          (click)="changeStock(-1)"
        >
          -
        </button>
        <span class="text-sm font-semibold">{{ product().stock ?? 0 }}</span>
        <button
          type="button"
          class="px-2 py-1 bg-slate-200 rounded hover:bg-slate-300"
          (click)="changeStock(1)"
        >
          +
        </button>
      </div>
      }

      @if (added) {
      <div class="mt-3 text-sm text-green-600 font-semibold">
        Added to cart successfully
      </div>
      }
    </div>
  `,
  styles: ``,
})
export class ProductCardComponent {
  cartService = inject(CartService);
  inventory = inject(InventoryService);
  router = inject(Router);
  product = input.required<Product>();
  isAdmin = false;
  added = false;
  constructor() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      try {
        const u = JSON.parse(user);
        this.isAdmin = u.role === 'admin';
      } catch {}
    }
  }
  changeStock(delta: number) {
    const current = this.product().stock ?? 0;
    const next = Math.max(current + delta, 0);
    this.product().stock = next;
    this.inventory.setStock(this.product().id, next);
  }

  addToCart(event: any) {
    event?.stopPropagation?.();
    this.cartService.addToCart(this.product());
    this.added = true;
    setTimeout(() => (this.added = false), 1500);
  }

  openDetails() {
    this.router.navigate(['/product', this.product().id], {
      state: { product: this.product() },
    });
  }
}
