import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  name = signal<string>('');
  email = signal<string>('');
  password = signal<string>('');
  confirmPassword = signal<string>('');
  error = signal<string>('');
  showPassword = signal<boolean>(false);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {
    const name = this.name().trim();
    const email = this.email().trim();
    const password = this.password();
    const confirmPassword = this.confirmPassword();

    if (!name || !email || !password) {
      this.error.set('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      this.error.set('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      this.error.set('Passwords do not match');
      return;
    }

    const result = this.authService.register(name, email, password);

    if (result.success) {
      this.error.set('');
      this.router.navigate(['/']);
    } else {
      this.error.set(result.message);
    }
  }

  togglePassword(): void {
    this.showPassword.update(v => !v);
  }
}
