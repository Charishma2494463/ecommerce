import { Injectable, signal, effect } from '@angular/core';
import { Order, OrderItem } from '../models/order.model';
import { CartItem } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly STORAGE_KEY = 'shopzone_orders';
  private orders = signal<Order[]>(this.loadFromStorage());

  constructor() {
    // Auto-save to localStorage whenever orders change
    effect(() => {
      this.saveToStorage(this.orders());
    });
  }

  private loadFromStorage(): Order[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(orders: Order[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to storage', e);
    }
  }

  getAllOrders(): Order[] {
    return this.orders();
  }

  getOrderById(id: number): Order | undefined {
    return this.orders().find(o => o.id === id);
  }

  getOrdersByUser(userId: number): Order[] {
    return this.orders().filter(o => o.userId === userId);
  }

  placeOrder(cartItems: CartItem[], address: string, phoneNumber: string, userId?: number): Order {
    const orderItems: OrderItem[] = cartItems.map(item => ({
      productId: item.product.id,
      productName: item.product.name,
      quantity: item.quantity,
      price: item.product.price
    }));

    const totalAmount = cartItems.reduce(
      (total, item) => total + (item.product.price * item.quantity), 0
    );

    const newOrder: Order = {
      id: Date.now(),
      userId: userId,
      items: orderItems,
      totalAmount: totalAmount,
      address: address,
      phoneNumber: phoneNumber,
      orderDate: new Date(),
      status: 'CONFIRMED'
    };

    this.orders.update(orders => [...orders, newOrder]);
    return newOrder;
  }

  updateOrderStatus(orderId: number, status: string): Order | undefined {
    let updatedOrder: Order | undefined;
    this.orders.update(orders =>
      orders.map(o => {
        if (o.id === orderId) {
          updatedOrder = { ...o, status };
          return updatedOrder;
        }
        return o;
      })
    );
    return updatedOrder;
  }

  cancelOrder(orderId: number): void {
    this.updateOrderStatus(orderId, 'CANCELLED');
  }
}
