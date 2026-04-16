import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicineCardComponent } from 'src/app/shared/components/medicine-card/medicine-card.component';
import { Medicine } from 'src/app/shared/models/medicine';
import { MedicineService } from 'src/app/services/medicine.service';
import { CartService } from '../../cart/cart.service';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MedicineCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  medicines: Medicine[] = [];
  isLoading = true;

  constructor(private medService: MedicineService, public cartService: CartService) {}

  ngOnInit() {
    this.loadMedicines();
  }

  loadMedicines() {
    this.medService.getMedicines().subscribe({
      next: (data) => {
        this.medicines = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}