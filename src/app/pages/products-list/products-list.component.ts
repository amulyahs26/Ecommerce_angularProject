import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductCardComponent } from './product-card/product-card.component';
import { InventoryService } from '../../services/inventory.service';

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description?: string;
  stock?: number;
  category: 'Men' | 'Women' | 'Kids' | 'Accessories';
};

@Component({
  selector: 'app-products-list',
  imports: [CommonModule, ProductCardComponent],
  template: `
    <section class="bg-slate-50 py-6 px-6 flex flex-col gap-4">
      <div *ngIf="!isLoggedIn" class="bg-white rounded-xl shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 class="text-xl font-semibold text-blue-600">Welcome to My Store</h2>
          <p class="text-sm text-gray-600">
            Browse and add items to your cart freely. Login or sign up to place an order at checkout.
          </p>
        </div>
        <div class="flex gap-3">
          <button (click)="goToLogin()" class="bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 transition">Login</button>
          <button (click)="goToSignup()" class="bg-green-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-600 transition">Sign Up</button>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow p-4 flex flex-wrap items-center gap-3">
        <span class="text-sm font-semibold text-gray-700">Browse by:</span>
        <button
          *ngFor="let cat of categoryOptions"
          (click)="selectedCategory.set(cat)"
          [class]="
            'px-3 py-2 rounded-lg text-sm font-semibold border transition ' +
            (selectedCategory() === cat
              ? 'bg-blue-500 text-white border-blue-500'
              : 'bg-white text-gray-700 border-slate-200 hover:border-blue-300')
          "
        >
          {{ cat }}
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        @for (product of filteredProducts(); track product.id) {
        <app-product-card [product]="product" />
        }
      </div>
    </section>
  `,
  styles: ``,
})
export class ProductsListComponent {
  inventory = inject(InventoryService);
  categoryOptions: Array<'All' | 'Men' | 'Women' | 'Kids' | 'Accessories'> = [
    'All',
    'Men',
    'Women',
    'Kids',
    'Accessories',
  ];
  selectedCategory = signal<'All' | 'Men' | 'Women' | 'Kids' | 'Accessories'>(
    'All'
  );
  products = signal<Product[]>([
    {
      id: 1,
      title: 'Classic Men’s Denim Jacket',
      price: 89.99,
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
      stock: 12,
      category: 'Men',
      description: 'Sturdy denim jacket with classic fit and versatile style.',
    },
    {
      id: 2,
      title: 'Men’s Casual Slim Tee',
      price: 24.5,
      image:
        'https://images.unsplash.com/photo-1491955478222-69ae25414368?auto=format&fit=crop&w=600&q=80',
      stock: 25,
      category: 'Men',
      description: 'Soft cotton slim tee for everyday comfort and layering.',
    },
    {
      id: 3,
      title: 'Women’s Summer Dress',
      price: 59.99,
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
      stock: 18,
      category: 'Women',
      description: 'Light, breezy summer dress with a flattering silhouette.',
    },
    {
      id: 4,
      title: 'Women’s Cozy Knit Sweater',
      price: 72,
      image:
        'https://images.unsplash.com/photo-1521572267360-188df2983881?auto=format&fit=crop&w=600&q=80',
      stock: 14,
      category: 'Women',
      description: 'Cozy knit sweater with relaxed fit and warm texture.',
    },
    {
      id: 5,
      title: 'Kids Graphic Hoodie',
      price: 34.99,
      image:
        'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80',
      stock: 20,
      category: 'Kids',
      description: 'Fun graphic hoodie that keeps kids comfy and warm.',
    },
    {
      id: 6,
      title: 'Kids Summer Set',
      price: 29.99,
      image:
        'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
      stock: 22,
      category: 'Kids',
      description: 'Breathable summer set perfect for play days.',
    },
    {
      id: 7,
      title: 'Minimalist Backpack',
      price: 64,
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
      stock: 15,
      category: 'Accessories',
      description: 'Minimalist backpack with ample space for daily carry.',
    },
    {
      id: 8,
      title: 'Classic Leather Belt',
      price: 39.99,
      image:
        'https://images.unsplash.com/photo-1542293787938-4d273c3600cf?auto=format&fit=crop&w=600&q=80',
      stock: 30,
      category: 'Accessories',
      description: 'Classic leather belt for casual and formal outfits.',
    },
    {
      id: 9,
      title: 'Men’s Athleisure Hoodie',
      price: 54.99,
      image:
        'https://images.unsplash.com/photo-1521572267360-1c7c75b8f49f?auto=format&fit=crop&w=600&q=80',
      stock: 18,
      category: 'Men',
      description: 'Athleisure hoodie with soft fleece interior.',
    },
    {
      id: 10,
      title: 'Men’s Running Shorts',
      price: 32.0,
      image:
        'https://images.unsplash.com/photo-1521572163474-4f303f39e1a3?auto=format&fit=crop&w=600&q=80',
      stock: 24,
      category: 'Men',
      description: 'Lightweight running shorts designed for breathability.',
    },
    {
      id: 11,
      title: 'Women’s Athletic Leggings',
      price: 48.5,
      image:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      stock: 28,
      category: 'Women',
      description: 'High-stretch leggings for training and all-day wear.',
    },
    {
      id: 12,
      title: 'Women’s Lightweight Jacket',
      price: 84.0,
      image:
        'https://images.unsplash.com/photo-1524504388940-1b0960b2bde7?auto=format&fit=crop&w=600&q=80',
      stock: 16,
      category: 'Women',
      description: 'Featherlight jacket with wind resistance.',
    },
    {
      id: 13,
      title: 'Kids Rain Jacket',
      price: 42.99,
      image:
        'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80',
      stock: 19,
      category: 'Kids',
      description: 'Water-resistant rain jacket for active kids.',
    },
    {
      id: 14,
      title: 'Kids Sneakers',
      price: 46.5,
      image:
        'https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=600&q=80',
      stock: 21,
      category: 'Kids',
      description: 'Durable sneakers built for everyday play.',
    },
    {
      id: 15,
      title: 'Unisex Beanie',
      price: 22.0,
      image:
        'https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=600&q=80',
      stock: 35,
      category: 'Accessories',
      description: 'Soft knit beanie to keep you warm in style.',
    },
    {
      id: 16,
      title: 'Travel Duffel Bag',
      price: 79.99,
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
      stock: 17,
      category: 'Accessories',
      description: 'Rugged duffel bag for travel and gym.',
    },
    {
      id: 17,
      title: 'Men’s Running Shoes',
      price: 96.0,
      image:
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      stock: 26,
      category: 'Men',
      description: 'Responsive running shoes for daily miles.',
    },
    {
      id: 18,
      title: 'Women’s Lightweight Trainers',
      price: 88.5,
      image:
        'https://images.unsplash.com/photo-1528701800489-20be9f9126cd?auto=format&fit=crop&w=900&q=80',
      stock: 24,
      category: 'Women',
      description: 'Lightweight trainers for gym and street.',
    },
    {
      id: 19,
      title: 'Kids Everyday Sneakers',
      price: 54.5,
      image:
        'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80',
      stock: 30,
      category: 'Kids',
      description: 'Comfortable sneakers sized for kids on the go.',
    },
    // Original starter products (restored)
    {
      id: 20,
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      price: 109.95,
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
      stock: 10,
      category: 'Accessories',
      description: 'Spacious backpack that fits laptops and daily essentials.',
    },
    {
      id: 21,
      title: 'Mens Casual Premium Slim Fit T-Shirts',
      price: 22.3,
      image:
        'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
      stock: 0,
      category: 'Men',
      description: 'Slim-fit tee with soft hand-feel.',
    },
    {
      id: 22,
      title: 'Mens Cotton Jacket',
      price: 55.99,
      image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png',
      stock: 5,
      category: 'Men',
      description: 'Cotton jacket with sturdy construction.',
    },
    {
      id: 23,
      title: 'Mens Casual Slim Fit',
      price: 15.99,
      image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png',
      stock: 7,
      category: 'Men',
      description: 'Casual slim fit top for everyday wear.',
    },
  ]);
  isLoggedIn = false;
  filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.products();
    return this.products().filter((p) => p.category === cat);
  });
  router = inject(Router);
  constructor() {
    this.isLoggedIn = !!localStorage.getItem('currentUser');
    // Apply persisted stock overrides (e.g., admin edits, orders)
    this.products.set(this.inventory.applyStockOverrides(this.products()));
    // Persist catalog for detail pages
    try {
      localStorage.setItem('productsCatalog', JSON.stringify(this.products()));
    } catch {}
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
