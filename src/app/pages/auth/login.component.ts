import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden animated-bg">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>

      <div class="bg-white/90 backdrop-blur p-8 rounded-xl shadow-2xl w-full max-w-sm relative z-10 border border-blue-100">
        <h2 class="text-2xl font-bold mb-6 text-center text-blue-600">Login</h2>
        <form (ngSubmit)="login()" class="flex flex-col gap-4">
          <input type="text" [(ngModel)]="username" name="username" placeholder="Username" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <input type="password" [(ngModel)]="password" name="password" placeholder="Password" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <label class="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" [(ngModel)]="isAdminLogin" name="isAdminLogin" />
            Login as admin
          </label>
          <input *ngIf="isAdminLogin" type="password" [(ngModel)]="adminKey" name="adminKey" placeholder="Admin secret key" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />

          <button type="submit" class="bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition">Login</button>
        </form>
        <div *ngIf="error" class="text-red-500 mt-4 text-center">{{ error }}</div>
        <div class="mt-4 text-center text-sm text-gray-500">
          Don't have an account? <a routerLink="/signup" class="text-blue-500 hover:underline font-semibold">Sign up</a>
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
        background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.15), transparent 35%),
          radial-gradient(circle at 80% 0%, rgba(59, 246, 198, 0.15), transparent 30%),
          radial-gradient(circle at 50% 80%, rgba(99, 102, 241, 0.2), transparent 35%);
        filter: blur(40px);
      }
      .floating-shape {
        position: absolute;
        width: 180px;
        height: 180px;
        border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
        opacity: 0.3;
        filter: blur(1px);
        animation: float 12s ease-in-out infinite;
      }
      .shape-1 {
        background: linear-gradient(135deg, #60a5fa, #34d399);
        top: 10%;
        left: 5%;
        animation-delay: 0s;
      }
      .shape-2 {
        background: linear-gradient(135deg, #a78bfa, #60a5fa);
        bottom: 8%;
        right: 10%;
        animation-delay: 2s;
      }
      .shape-3 {
        background: linear-gradient(135deg, #f59e0b, #f472b6);
        top: 40%;
        right: 35%;
        animation-delay: 4s;
      }
      @keyframes float {
        0%,
        100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-20px) rotate(3deg);
        }
      }
    `,
  ]
})
export class LoginComponent {
  private router = inject(Router);
  private auth = inject(AuthService);
  username = '';
  password = '';
  error = '';
  isAdminLogin = false;
  adminKey = '';
  private readonly ADMIN_SECRET = 'admin123';

  login() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u: any) => u.username === this.username && u.password === this.password
    );
    if (user) {
      const role = user.role || 'user';
      if (this.isAdminLogin) {
        if (this.adminKey !== this.ADMIN_SECRET) {
          this.error = 'Invalid admin secret';
          return;
        }
        if (role !== 'admin') {
          this.error = 'This account is not an admin account';
          return;
        }
      }
      this.auth.setUser(user);
      // If there is already something in cart, take user to cart. Otherwise home.
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const destination = Array.isArray(cart) && cart.length > 0 ? '/cart' : '/';
      this.router.navigate([destination]);
    } else {
      this.error = 'Invalid credentials';
    }
  }
}
