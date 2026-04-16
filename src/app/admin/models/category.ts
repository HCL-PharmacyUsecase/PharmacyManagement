export interface Category {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
  medicineCount: number;
  createdAt: string;
}

export interface CategoryFormData {
  name: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}