import { Component, inject, input } from '@angular/core';
import { Product } from '../../products-list/products-list.component';
import { CartProduct } from '../../../services/cart.service';
import { ButtonComponent } from '../../../components/button/button.component';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [ButtonComponent],
  template: `
    <div class="bg-white shadow-md border rounded-xl p-6 flex gap-4 items-center">
      <img [src]="item().product.image" class="w-[50px] h-[50px] object-contain" />
      <div class="flex flex-col">
        <span class="text-md font-bold">{{ item().product.title }}</span>
        <span class="text-sm"> {{ '$' + item().product.price }}</span>
        <span class="text-xs mt-1" [class]="item().product.stock ? 'text-green-500' : 'text-red-500'">
          @if (item().product.stock) { {{ item().product.stock }} left } @else { Out of stock }
        </span>
      </div>
      <div class="flex-1"></div>
      <div class="flex items-center gap-2">
        <button class="px-2 py-1 bg-gray-200 rounded" (click)="decreaseQty()" [disabled]="qty <= 1 || (item().product.stock ?? 0) < 1">-</button>
        <span class="font-bold">{{ qty }}</span>
        <button class="px-2 py-1 bg-gray-200 rounded" (click)="increaseQty()" [disabled]="(item().product.stock ?? 0) === 0 || qty >= (item().product.stock ?? 0)">+</button>
      </div>
      <app-button
        label="Remove"
        (btnClicked)="cartService.removeFromCart(item().product)"
      />
    </div>
  `,
  styles: ``,
})
export class CartItemComponent {
  item = input.required<CartProduct>();
  cartService = inject(CartService);

  get qty() {
    return this.item().quantity;
  }

  increaseQty() {
    const product = this.item().product;
    if ((product.stock ?? 0) > 0 && this.qty < (product.stock ?? 0)) {
      this.cartService.updateQuantity(product, this.qty + 1);
    }
  }

  decreaseQty() {
    const product = this.item().product;
    if (this.qty > 1) {
      this.cartService.updateQuantity(product, this.qty - 1);
    }
  }
}
