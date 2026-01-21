import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private STORAGE_KEY = 'stockOverrides';

  private readOverrides(): Record<number, number> {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  private writeOverrides(data: Record<number, number>) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  applyStockOverrides<T extends { id: number; stock?: number }>(items: T[]): T[] {
    const overrides = this.readOverrides();
    return items.map((item) =>
      overrides[item.id] !== undefined
        ? { ...item, stock: overrides[item.id] }
        : item
    );
  }

  setStock(productId: number, stock: number) {
    const overrides = this.readOverrides();
    overrides[productId] = stock;
    this.writeOverrides(overrides);
  }
}

