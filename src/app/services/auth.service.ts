import { Injectable, computed, signal } from '@angular/core';

export type StoredUser = {
  username: string;
  password: string;
  email?: string;
  address?: string;
  contact?: string;
  role?: string;
  orders?: any[];
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSignal = signal<StoredUser | null>(this.readStoredUser());
  isLoggedIn = computed(() => !!this.currentUserSignal());

  currentUser() {
    return this.currentUserSignal();
  }

  setUser(user: StoredUser | null) {
    this.currentUserSignal.set(user);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  logout() {
    this.setUser(null);
  }

  private readStoredUser(): StoredUser | null {
    try {
      const raw = localStorage.getItem('currentUser');
      return raw ? (JSON.parse(raw) as StoredUser) : null;
    } catch {
      return null;
    }
  }
}

