import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MedicineService } from '../../../services/medicine.service';
import { CartService } from '../../cart/cart.service';
import { Medicine } from 'src/app/shared/models/medicine';

@Component({
  selector: 'app-medicine-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './medicine-details.component.html',
  styleUrls: ['./medicine-details.component.css']
})
export class MedicineDetailsComponent implements OnInit {
  medicine?: Medicine;
  isLoading = true;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private medService: MedicineService,
    private cartService: CartService,
    private router: Router
  ) {}

  decrementQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  incrementQuantity() {
    this.quantity++;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.medService.getMedicineById(+id).subscribe({
        next: (data) => {
          this.medicine = data;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          // Redirect if not found
          this.router.navigate(['/home']);
        }
      });
    }
  }

  addToCart() {
    if (this.medicine) {
      // Add logic to handle quantity if you want to add multiple at once
      for(let i=0; i<this.quantity; i++) {
        this.cartService.addToCart(this.medicine);
      }
    }
  }
}