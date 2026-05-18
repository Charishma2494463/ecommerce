import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    public authService: AuthService,
    private router: Router
  ) {
    // Redirect if not admin
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/login']);
    }
  }

  get totalProducts(): number {
    return this.productService.getAllProducts().length;
  }

  get totalOrders(): number {
    return this.orderService.getAllOrders().length;
  }

  get totalRevenue(): number {
    return this.orderService.getAllOrders().reduce((sum, order) => sum + order.totalAmount, 0);
  }

  get outOfStockProducts(): number {
    return this.productService.getAllProducts().filter(p => !p.inStock).length;
  }
}
