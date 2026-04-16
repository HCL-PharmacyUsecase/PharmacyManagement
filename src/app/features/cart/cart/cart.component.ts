import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cartItems$ = this.cartService.cart$;

  constructor(public cartService: CartService, private router: Router) {}

  onCheckout() {
    if (this.cartService.total === 0) {
      alert('Cart is empty');
      return;
    }
    this.router.navigate(['/checkout']);
  }
}