export interface DashboardStats {
  totalMedicines: number;
  activeMedicines: number;
  totalCategories: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalRevenue: number;
  monthlyRevenue: number;
  totalCustomers: number;
  pendingPrescriptions: number;
  lowStockMedicines: number;
  outOfStockMedicines: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  orders: number;
}

export interface TopSellingMedicine {
  medicineId: number;
  medicineName: string;
  categoryName: string;
  totalSold: number;
  revenue: number;
  imageUrl: string;
}

export interface RecentOrder {
  id: number;
  orderNumber: string;
  customerName: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}