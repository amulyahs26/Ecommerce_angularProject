import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden animated-bg">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>

      <div class="bg-white/90 backdrop-blur p-8 rounded-xl shadow-2xl w-full max-w-md relative z-10 border border-blue-100">
        <h2 class="text-2xl font-bold mb-6 text-center text-blue-600">Profile</h2>
        <form (ngSubmit)="save()" class="flex flex-col gap-4">
          <input type="text" [(ngModel)]="username" name="username" placeholder="Username" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <input type="email" [(ngModel)]="email" name="email" placeholder="Email" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <input type="text" [(ngModel)]="address" name="address" placeholder="Address" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" required />
          <input type="text" [(ngModel)]="contact" name="contact" placeholder="Contact Number" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" pattern="\\d*" maxlength="15" (input)="onContactInput($event)" />
          <button type="submit" class="bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition">Save</button>
        </form>
        <div *ngIf="message" class="text-green-600 mt-4 text-center">{{ message }}</div>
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
export class ProfileComponent {
  username = '';
  email = '';
  address = '';
  contact = '';
  message = '';

  onContactInput(event: any) {
    const val = event.target.value.replace(/\D/g, '');
    this.contact = val;
    event.target.value = val;
  }

  constructor() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      try {
        const u = JSON.parse(user);
        this.username = u.username || '';
        this.email = u.email || '';
        this.address = u.address || '';
        this.contact = u.contact || '';
      } catch {}
    }
  }

  save() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const idx = users.findIndex((u: any) => u.username === this.username);
    if (idx > -1) {
      users[idx].email = this.email;
      users[idx].address = this.address;
      users[idx].contact = this.contact;
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify(users[idx]));
      this.message = 'Profile updated successfully!';
    }
  }
}
