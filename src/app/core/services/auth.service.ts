import { Injectable, signal } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  
  isLoggedIn = signal<boolean>(false);
  isAdmin = signal<boolean>(false);
  user = this.currentUser.asReadonly();

  constructor() {
    this.checkStoredUser();
  }

  private checkStoredUser(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
      this.isAdmin.set(user.role === 'ADMIN');
    }
  }

  login(email: string, password: string): { success: boolean; message: string; user?: User } {
    // Admin login
    if (email === 'admin@shopzone.com' && password === 'admin123') {
      const adminUser: User = {
        id: 1,
        name: 'Admin',
        email: email,
        role: 'ADMIN',
        token: 'admin-token-123'
      };
      this.setUser(adminUser);
      return { success: true, message: 'Admin login successful!', user: adminUser };
    }

    // Regular user login (mock)
    if (email && password.length >= 6) {
      const user: User = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        role: 'USER',
        token: 'user-token-' + Date.now()
      };
      this.setUser(user);
      return { success: true, message: 'Login successful!', user };
    }

    return { success: false, message: 'Invalid email or password' };
  }

  register(name: string, email: string, password: string): { success: boolean; message: string; user?: User } {
    if (!name || !email || password.length < 6) {
      return { success: false, message: 'Please fill all fields. Password must be at least 6 characters.' };
    }

    const user: User = {
      id: Date.now(),
      name: name,
      email: email,
      role: 'USER',
      token: 'user-token-' + Date.now()
    };
    this.setUser(user);
    return { success: true, message: 'Registration successful!', user };
  }

  private setUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUser.set(user);
    this.isLoggedIn.set(true);
    this.isAdmin.set(user.role === 'ADMIN');
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.isAdmin.set(false);
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }
}
