import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { AuthService } from '../../../core/services/auth.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.scss'
})
export class ProductManagementComponent {
  products = signal<Product[]>([]);
  showAddModal = signal<boolean>(false);
  showEditModal = signal<boolean>(false);
  editingProduct = signal<Product | null>(null);

  // New product form
  newProduct = signal({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    categoryId: 1,
    quantity: 5,
    rating: 4.0
  });

  constructor(
    private productService: ProductService,
    public categoryService: CategoryService,
    private authService: AuthService,
    private router: Router
  ) {
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/login']);
    }
    this.loadProducts();
  }

  loadProducts(): void {
    this.products.set(this.productService.getAllProducts());
  }

  openAddModal(): void {
    this.newProduct.set({
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      categoryId: 1,
      quantity: 5,
      rating: 4.0
    });
    this.showAddModal.set(true);
  }

  closeAddModal(): void {
    this.showAddModal.set(false);
  }

  addProduct(): void {
    const product = this.newProduct();
    if (!product.name || !product.price) {
      alert('Please fill in all required fields');
      return;
    }

    const categoryName = this.categoryService.getCategoryById(product.categoryId)?.name || '';
    
    this.productService.addProduct({
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl || 'https://via.placeholder.com/400x400?text=Product',
      categoryId: product.categoryId,
      categoryName: categoryName,
      quantity: product.quantity,
      rating: product.rating,
      inStock: product.quantity > 0
    });

    this.loadProducts();
    this.closeAddModal();
  }

  openEditModal(product: Product): void {
    this.editingProduct.set({ ...product });
    this.showEditModal.set(true);
  }

  closeEditModal(): void {
    this.showEditModal.set(false);
    this.editingProduct.set(null);
  }

  updateProduct(): void {
    const product = this.editingProduct();
    if (!product) return;

    const categoryName = this.categoryService.getCategoryById(product.categoryId)?.name || '';

    this.productService.updateProduct(product.id, {
      ...product,
      categoryName: categoryName,
      inStock: product.quantity > 0
    });

    this.loadProducts();
    this.closeEditModal();
  }

  deleteProduct(productId: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(productId);
      this.loadProducts();
    }
  }
}
