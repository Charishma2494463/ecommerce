import { Injectable, signal } from '@angular/core';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private sampleCategories: Category[] = [
    { id: 1, name: 'Electronics', description: 'Phones, Laptops, Headphones & More', imageUrl: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300' },
    { id: 2, name: 'Fashion', description: 'Clothing, Shoes & Accessories', imageUrl: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300' },
    { id: 3, name: 'Books', description: 'Fiction, Non-fiction & Educational', imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300' },
    { id: 4, name: 'Home & Kitchen', description: 'Appliances, Furniture & Decor', imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300' },
    { id: 5, name: 'Sports & Fitness', description: 'Equipment, Wearables & Gear', imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300' }
  ];

  private categories = signal<Category[]>(this.sampleCategories);

  getAllCategories(): Category[] {
    return this.categories();
  }

  getCategoryById(id: number): Category | undefined {
    return this.categories().find(c => c.id === id);
  }

  addCategory(category: Omit<Category, 'id'>): Category {
    const newCategory: Category = {
      ...category,
      id: Math.max(...this.categories().map(c => c.id)) + 1
    };
    this.categories.update(cats => [...cats, newCategory]);
    return newCategory;
  }

  updateCategory(id: number, updates: Partial<Category>): Category | undefined {
    let updatedCategory: Category | undefined;
    this.categories.update(cats =>
      cats.map(c => {
        if (c.id === id) {
          updatedCategory = { ...c, ...updates };
          return updatedCategory;
        }
        return c;
      })
    );
    return updatedCategory;
  }

  deleteCategory(id: number): void {
    this.categories.update(cats => cats.filter(c => c.id !== id));
  }
}
