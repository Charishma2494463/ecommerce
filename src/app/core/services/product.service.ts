import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly STORAGE_KEY = 'shopzone_products';
  
  // Sample products data - 5 items per category with quantity 5
  private sampleProducts: Product[] = [
    // Electronics (categoryId: 1)
    { id: 1, name: 'iPhone 15 Pro', description: 'Latest Apple smartphone with A17 Pro chip, titanium design, and advanced camera system. Features 6.1-inch Super Retina XDR display.', price: 999, imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', categoryId: 1, categoryName: 'Electronics', quantity: 5, rating: 4.8, inStock: true },
    { id: 2, name: 'Samsung Galaxy S24 Ultra', description: 'Premium Android smartphone with Galaxy AI, S Pen, and 200MP camera. Titanium frame with 6.8-inch QHD+ display.', price: 1199, imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400', categoryId: 1, categoryName: 'Electronics', quantity: 5, rating: 4.7, inStock: true },
    { id: 3, name: 'Sony WH-1000XM5', description: 'Industry-leading noise canceling wireless headphones with exceptional sound quality and 30-hour battery life.', price: 349, imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', categoryId: 1, categoryName: 'Electronics', quantity: 5, rating: 4.9, inStock: true },
    { id: 4, name: 'MacBook Pro 16"', description: 'Powerful laptop with M3 Pro chip, 18-hour battery, Liquid Retina XDR display. Perfect for professionals.', price: 2499, imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', categoryId: 1, categoryName: 'Electronics', quantity: 5, rating: 4.9, inStock: true },
    { id: 5, name: 'iPad Pro 12.9"', description: 'Most advanced iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil support.', price: 1099, imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', categoryId: 1, categoryName: 'Electronics', quantity: 0, rating: 4.8, inStock: false },

    // Fashion (categoryId: 2)
    { id: 6, name: 'Nike Air Max 270', description: 'Comfortable lifestyle shoes with Max Air unit for all-day cushioning. Breathable mesh upper.', price: 150, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', categoryId: 2, categoryName: 'Fashion', quantity: 5, rating: 4.5, inStock: true },
    { id: 7, name: 'Levi\'s 501 Original Jeans', description: 'Classic straight fit jeans with authentic vintage style. Made from premium denim.', price: 79, imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', categoryId: 2, categoryName: 'Fashion', quantity: 5, rating: 4.4, inStock: true },
    { id: 8, name: 'Ray-Ban Aviator Sunglasses', description: 'Iconic aviator style sunglasses with polarized lenses. Timeless design since 1937.', price: 169, imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', categoryId: 2, categoryName: 'Fashion', quantity: 5, rating: 4.6, inStock: true },
    { id: 9, name: 'Adidas Ultraboost 23', description: 'Premium running shoes with responsive BOOST midsole and Primeknit upper for ultimate comfort.', price: 190, imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', categoryId: 2, categoryName: 'Fashion', quantity: 5, rating: 4.7, inStock: true },
    { id: 10, name: 'North Face Puffer Jacket', description: 'Warm and stylish winter jacket with 700-fill goose down insulation. Water-resistant.', price: 299, imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', categoryId: 2, categoryName: 'Fashion', quantity: 0, rating: 4.5, inStock: false },

    // Books (categoryId: 3)
    { id: 11, name: 'The Alchemist', description: 'Paulo Coelho\'s masterpiece about following your dreams. A timeless story of self-discovery.', price: 15, imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', categoryId: 3, categoryName: 'Books', quantity: 5, rating: 4.8, inStock: true },
    { id: 12, name: 'Atomic Habits', description: 'James Clear\'s guide to building good habits and breaking bad ones. Practical strategies for success.', price: 18, imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400', categoryId: 3, categoryName: 'Books', quantity: 5, rating: 4.9, inStock: true },
    { id: 13, name: 'Think and Grow Rich', description: 'Napoleon Hill\'s classic guide to success and wealth. Timeless principles for achievement.', price: 14, imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', categoryId: 3, categoryName: 'Books', quantity: 5, rating: 4.6, inStock: true },
    { id: 14, name: 'Rich Dad Poor Dad', description: 'Robert Kiyosaki\'s bestseller about financial literacy and building wealth.', price: 16, imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', categoryId: 3, categoryName: 'Books', quantity: 5, rating: 4.7, inStock: true },
    { id: 15, name: 'The Psychology of Money', description: 'Morgan Housel\'s insights into how people think about money and make financial decisions.', price: 19, imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400', categoryId: 3, categoryName: 'Books', quantity: 5, rating: 4.8, inStock: true },

    // Home & Kitchen (categoryId: 4)
    { id: 16, name: 'Instant Pot Duo 7-in-1', description: 'Multi-functional electric pressure cooker. Pressure cook, slow cook, rice cooker, steamer, and more.', price: 89, imageUrl: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', categoryId: 4, categoryName: 'Home & Kitchen', quantity: 5, rating: 4.7, inStock: true },
    { id: 17, name: 'Dyson V15 Vacuum', description: 'Cordless vacuum with laser dust detection. Powerful suction and intelligent cleaning.', price: 749, imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400', categoryId: 4, categoryName: 'Home & Kitchen', quantity: 5, rating: 4.8, inStock: true },
    { id: 18, name: 'KitchenAid Stand Mixer', description: 'Professional-grade stand mixer with 10 speeds. Perfect for baking enthusiasts.', price: 379, imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', categoryId: 4, categoryName: 'Home & Kitchen', quantity: 5, rating: 4.9, inStock: true },
    { id: 19, name: 'Nespresso Vertuo Coffee Machine', description: 'Premium coffee maker with centrifusion technology. Makes espresso and coffee.', price: 199, imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400', categoryId: 4, categoryName: 'Home & Kitchen', quantity: 0, rating: 4.6, inStock: false },
    { id: 20, name: 'Air Fryer XL', description: 'Large capacity air fryer for healthy cooking. Crispy results with little to no oil.', price: 129, imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400', categoryId: 4, categoryName: 'Home & Kitchen', quantity: 5, rating: 4.5, inStock: true },

    // Sports & Fitness (categoryId: 5)
    { id: 21, name: 'Apple Watch Series 9', description: 'Advanced fitness tracking with heart rate, ECG, and blood oxygen monitoring.', price: 399, imageUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400', categoryId: 5, categoryName: 'Sports & Fitness', quantity: 5, rating: 4.8, inStock: true },
    { id: 22, name: 'Yoga Mat Premium', description: 'Extra thick non-slip yoga mat. Perfect for yoga, pilates, and floor exercises.', price: 45, imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', categoryId: 5, categoryName: 'Sports & Fitness', quantity: 5, rating: 4.5, inStock: true },
    { id: 23, name: 'Adjustable Dumbbell Set', description: 'Space-saving adjustable dumbbells from 5 to 52.5 lbs. Quick weight change system.', price: 349, imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', categoryId: 5, categoryName: 'Sports & Fitness', quantity: 5, rating: 4.7, inStock: true },
    { id: 24, name: 'Resistance Bands Set', description: 'Complete set of 5 resistance bands for full body workout. Includes door anchor and handles.', price: 29, imageUrl: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400', categoryId: 5, categoryName: 'Sports & Fitness', quantity: 5, rating: 4.4, inStock: true },
    { id: 25, name: 'Fitbit Charge 6', description: 'Advanced fitness tracker with GPS, heart rate monitoring, and sleep tracking.', price: 159, imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', categoryId: 5, categoryName: 'Sports & Fitness', quantity: 5, rating: 4.6, inStock: true }
  ];

  private products = signal<Product[]>(this.loadFromStorage());

  constructor() {
    // Auto-save to localStorage whenever products change
    effect(() => {
      this.saveToStorage(this.products());
    });
  }

  private loadFromStorage(): Product[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      // First time - save sample products
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.sampleProducts));
      return this.sampleProducts;
    } catch {
      return this.sampleProducts;
    }
  }

  private saveToStorage(products: Product[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to storage', e);
    }
  }

  getAllProducts() {
    return this.products();
  }

  getProductById(id: number): Product | undefined {
    return this.products().find(p => p.id === id);
  }

  getProductsByCategory(categoryId: number): Product[] {
    return this.products().filter(p => p.categoryId === categoryId);
  }

  searchProducts(query: string): Product[] {
    const searchTerm = query.toLowerCase();
    return this.products().filter(p => 
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.categoryName?.toLowerCase().includes(searchTerm)
    );
  }

  getFeaturedProducts(): Product[] {
    return this.products().slice(0, 8);
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: Math.max(...this.products().map(p => p.id)) + 1
    };
    this.products.update(products => [...products, newProduct]);
    return newProduct;
  }

  updateProduct(id: number, updates: Partial<Product>): Product | undefined {
    let updatedProduct: Product | undefined;
    this.products.update(products => 
      products.map(p => {
        if (p.id === id) {
          updatedProduct = { ...p, ...updates };
          return updatedProduct;
        }
        return p;
      })
    );
    return updatedProduct;
  }

  deleteProduct(id: number): void {
    this.products.update(products => products.filter(p => p.id !== id));
  }

  // Update stock when item is purchased
  updateStock(productId: number, quantityChange: number): void {
    this.products.update(products =>
      products.map(p => {
        if (p.id === productId) {
          const newQuantity = Math.max(0, p.quantity - quantityChange);
          return { ...p, quantity: newQuantity, inStock: newQuantity > 0 };
        }
        return p;
      })
    );
  }

  // Reset products to sample data
  resetProducts(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.products.set(this.sampleProducts);
  }
}
