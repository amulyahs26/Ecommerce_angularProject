import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../products-list/products-list.component';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div class="bg-white shadow-xl border rounded-2xl max-w-4xl w-full overflow-hidden">
        <div *ngIf="product; else notFound" class="grid md:grid-cols-2 gap-0">
          <div class="relative bg-slate-100 h-80 md:h-full overflow-hidden">
            <img
              [src]="product.image"
              alt="{{ product.title }}"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="p-8 flex flex-col gap-4">
            <div class="text-sm uppercase tracking-wide text-blue-500 font-semibold">
              {{ product.category }}
            </div>
            <h1 class="text-2xl font-bold text-gray-900">{{ product.title }}</h1>
            <div class="text-xl font-semibold text-green-600">{{ '$ ' + product.price }}</div>
            <div class="text-sm text-gray-600">Stock: {{ product.stock ?? 0 }}</div>
            <p class="text-sm text-gray-700 leading-relaxed" *ngIf="product.description">
              {{ product.description }}
            </p>
            <div class="flex gap-3 mt-4">
              <button
                (click)="addToCart()"
                class="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
              >
                Add to Cart
              </button>
              <a routerLink="/" class="px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition">Back to store</a>
            </div>
            <div *ngIf="added" class="text-sm text-green-600 font-semibold">
              Added to cart successfully
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #notFound>
      <div class="p-8 text-center text-gray-600">Product not found.</div>
    </ng-template>
  `,
  styles: [],
})
export class ProductDetailComponent {
  product: Product | null = null;
  private cart = inject(CartService);
  added = false;

  constructor(private route: ActivatedRoute, private router: Router) {
    // Prefer navigation state
    const navProduct = this.router.getCurrentNavigation()?.extras.state?.[
      'product'
    ] as Product | undefined;
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (navProduct && (!id || navProduct.id === id)) {
      this.product = navProduct;
      return;
    }

    // Fallback to catalog stored locally
    try {
      const raw = localStorage.getItem('productsCatalog');
      if (raw) {
        const list: Product[] = JSON.parse(raw);
        if (id !== null) {
          this.product = list.find((p) => p.id === id) || null;
        }
      }
    } catch {
      this.product = null;
    }
  }

  addToCart() {
    if (!this.product) return;
    this.cart.addToCart(this.product);
    this.added = true;
    setTimeout(() => (this.added = false), 1500);
  }
}

