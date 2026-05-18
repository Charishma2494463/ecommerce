import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | undefined>(undefined);
  quantity = signal<number>(1);
  showOrderModal = signal<boolean>(false);
  orderAddress = signal<string>('');
  orderPhone = signal<string>('');
  orderPlaced = signal<boolean>(false);

  constructor(
    private productService: ProductService,
    public cartService: CartService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = Number(params['id']);
      const product = this.productService.getProductById(productId);
      this.product.set(product);
    });
  }

  incrementQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decrementQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(): void {
    const product = this.product();
    if (product && product.inStock) {
      this.cartService.addToCart(product, this.quantity());
    }
  }

  openOrderModal(): void {
    this.showOrderModal.set(true);
  }

  closeOrderModal(): void {
    this.showOrderModal.set(false);
    this.orderAddress.set('');
    this.orderPhone.set('');
  }

  placeOrder(): void {
    // Redirect to checkout
    const product = this.product();
    if (product) {
      this.cartService.addToCart(product, this.quantity());
      this.router.navigate(['/checkout']);
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('☆');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars;
  }
}
