import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden animated-bg">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>

      <div class="bg-white/90 backdrop-blur p-8 rounded-xl shadow-2xl w-full max-w-sm relative z-10 border border-green-100">
        <h2 class="text-2xl font-bold mb-6 text-center text-green-600">Sign Up</h2>
        <form (ngSubmit)="signup()" class="flex flex-col gap-4">
          <input type="text" [(ngModel)]="username" name="username" placeholder="Username" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" required />
          <input type="password" [(ngModel)]="password" name="password" placeholder="Password" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" required />
          <input type="email" [(ngModel)]="email" name="email" placeholder="Email" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" />
          <input type="text" [(ngModel)]="address" name="address" placeholder="Address" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" />
          <input type="text" [(ngModel)]="contact" name="contact" placeholder="Contact number" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" />

          <label class="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" [(ngModel)]="isAdmin" name="isAdmin" />
            Register as admin
          </label>
          <input *ngIf="isAdmin" type="password" [(ngModel)]="adminKey" name="adminKey" placeholder="Admin secret key" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400" required />

          <button type="submit" class="bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition">Sign Up</button>
        </form>
        <div *ngIf="error" class="text-red-500 mt-4 text-center">{{ error }}</div>
        <div class="mt-4 text-center text-sm text-gray-500">
          Already have an account? <a routerLink="/login" class="text-green-500 hover:underline font-semibold">Login</a>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .animated-bg::before {
        content: '';
        position: absolute;
        inset: -30%;
        background: radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.15), transparent 35%),
          radial-gradient(circle at 80% 0%, rgba(59, 130, 246, 0.12), transparent 30%),
          radial-gradient(circle at 50% 80%, rgba(236, 72, 153, 0.15), transparent 35%);
        filter: blur(40px);
      }
      .floating-shape {
        position: absolute;
        width: 180px;
        height: 180px;
        border-radius: 40% 60% 70% 30% / 40% 50% 50% 60%;
        opacity: 0.28;
        filter: blur(1px);
        animation: float 14s ease-in-out infinite;
      }
      .shape-1 {
        background: linear-gradient(135deg, #34d399, #60a5fa);
        top: 12%;
        left: 8%;
        animation-delay: 0s;
      }
      .shape-2 {
        background: linear-gradient(135deg, #a78bfa, #34d399);
        bottom: 6%;
        right: 8%;
        animation-delay: 2s;
      }
      .shape-3 {
        background: linear-gradient(135deg, #f59e0b, #10b981);
        top: 42%;
        right: 32%;
        animation-delay: 4s;
      }
      @keyframes float {
        0%,
        100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-18px) rotate(2deg);
        }
      }
    `,
  ]
})
export class SignupComponent {
  private router = inject(Router);
  private auth = inject(AuthService);
  username = '';
  password = '';
  error = '';
  email = '';
  address = '';
  contact = '';
  isAdmin = false;
  adminKey = '';
  private readonly ADMIN_SECRET = 'admin123';

  signup() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: any) => u.username === this.username)) {
      this.error = 'Username already exists';
      return;
    }
    if (this.isAdmin && this.adminKey !== this.ADMIN_SECRET) {
      this.error = 'Invalid admin secret';
      return;
    }
    users.push({
      username: this.username,
      password: this.password,
      email: this.email,
      address: this.address,
      contact: this.contact,
      role: this.isAdmin ? 'admin' : 'user',
      orders: [],
    });
    localStorage.setItem('users', JSON.stringify(users));
    this.auth.setUser({
      username: this.username,
      password: this.password,
      email: this.email,
      address: this.address,
      contact: this.contact,
      role: this.isAdmin ? 'admin' : 'user',
      orders: [],
    });
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const destination = Array.isArray(cart) && cart.length > 0 ? '/cart' : '/';
    this.router.navigate([destination]);
  }
}
