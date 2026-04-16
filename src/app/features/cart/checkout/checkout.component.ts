import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  checkoutForm = this.fb.group({
    address: ['', Validators.required],
    paymentMethod: ['CreditCard', Validators.required]
  });

  constructor(
    private fb: FormBuilder, 
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  placeOrder() {
    if (this.checkoutForm.invalid) return;
    
    const orderPayload = {
      items: this.cartService['cartItems'], // Access private property carefully or expose via method
      total: this.cartService.total,
      ...this.checkoutForm.value
    };

    this.orderService.placeOrder(orderPayload).subscribe({
      next: () => {
        this.cartService.clearCart();
        this.router.navigate(['/profile/orders']);
      },
      error: (err) => alert('Order failed')
    });
  }
}