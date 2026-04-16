import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Order } from 'src/app/shared/models/order';
import { OrderService } from 'src/app/services/order.service';


@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {
  orders: Order[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    // Mock userId
    this.orderService.getOrderHistory('1').subscribe(data => this.orders = data);
  }
}