import { Injectable } from '@angular/core';
import { CartProduct } from '../services/cart.service';

export type StoredOrder = {
  date: string | Date;
  items: CartProduct[];
  total: number;
  userSummary: {
    username: string;
    email?: string;
    address?: string;
    contact?: string;
  };
};

@Injectable({ providedIn: 'root' })
export class OrderStorageService {
  saveOrder(order: CartProduct[], total: number) {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) return;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex((u: any) => u.username === user.username);
    if (idx > -1) {
      users[idx].orders = users[idx].orders || [];
      const snapshot: StoredOrder = {
        date: new Date(),
        items: order,
        total,
        userSummary: {
          username: user.username,
          email: user.email,
          address: user.address,
          contact: user.contact,
        },
      };
      users[idx].orders.push(snapshot);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  getOrders(): StoredOrder[] {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) return [];
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex((u: any) => u.username === user.username);
    if (idx > -1) {
      return users[idx].orders || [];
    }
    return [];
  }
}
