import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Medicine } from 'src/app/shared/models/medicine';


@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  addToCart(medicine: Medicine) {
    const existing = this.cartItems.find(i => i.id === medicine.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems.push({ ...medicine, quantity: 1 });
    }
    this.cartSubject.next([...this.cartItems]);
  }

  removeFromCart(id: number) {
    this.cartItems = this.cartItems.filter(i => i.id !== id);
    this.cartSubject.next([...this.cartItems]);
  }

  get total() {
    return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next([]);
  }
}