import { Injectable, inject, signal } from '@angular/core';
import { Product } from '../pages/products-list/products-list.component';
import { InventoryService } from './inventory.service';

export type CartProduct = {
  product: Product;
  quantity: number;
};

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private inventory = inject(InventoryService);
  cart = signal<CartProduct[]>(this.loadCart());

  private loadCart(): CartProduct[] {
    try {
      const raw = localStorage.getItem('cart');
      const parsed: CartProduct[] = raw ? JSON.parse(raw) : [];
      // Apply latest stock overrides in case admin changed stock
      return parsed.map((cp) => ({
        ...cp,
        product: {
          ...cp.product,
          stock: this.inventory.applyStockOverrides([cp.product])[0].stock,
        },
      }));
    } catch {
      return [];
    }
  }

  private persistCart() {
    try {
      localStorage.setItem('cart', JSON.stringify(this.cart()));
    } catch {
      /* ignore storage errors */
    }
  }

  addToCart(product: Product, quantity: number = 1) {
    const cartItems = this.cart();
    const idx = cartItems.findIndex((cp) => cp.product.id === product.id);
    const availableStock = product.stock ?? 0;
    if (idx > -1) {
      // Update quantity if already in cart
      const newQty = Math.min(cartItems[idx].quantity + quantity, availableStock);
      cartItems[idx].quantity = newQty;
      this.cart.set([...cartItems]);
      this.persistCart();
    } else {
      const addQty = Math.min(quantity, availableStock);
      if (addQty > 0) {
        this.cart.set([...cartItems, { product, quantity: addQty }]);
        this.persistCart();
      }
    }
  }

  updateQuantity(product: Product, quantity: number) {
    const cartItems = this.cart();
    const idx = cartItems.findIndex((cp) => cp.product.id === product.id);
    if (idx > -1 && quantity > 0 && quantity <= (product.stock ?? 0)) {
      cartItems[idx].quantity = quantity;
      this.cart.set([...cartItems]);
      this.persistCart();
    }
  }

  removeFromCart(product: Product) {
    this.cart.set(this.cart().filter((cp) => cp.product.id !== product.id));
    this.persistCart();
  }

  checkout() {
    // Decrease stock by ordered quantity
    for (const cp of this.cart()) {
      cp.product.stock = (cp.product.stock ?? 0) - cp.quantity;
      this.inventory.setStock(cp.product.id, cp.product.stock ?? 0);
    }
    this.cart.set([]);
    this.persistCart();
  }
}
