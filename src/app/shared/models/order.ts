import { Medicine } from './medicine';

export interface OrderItem {
  medicineId: number;
  medicineName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  date: Date;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  totalAmount: number;
  items: OrderItem[];
}