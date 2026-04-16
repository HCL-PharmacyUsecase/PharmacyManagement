export interface Medicine {
  id: number;
  name: string;
  genericName: string;
  description: string;
  manufacturer: string;
  price: number;
  discountPrice?: number;
  stockQuantity: number;
  dosageForm: string;
  strength: string;
  categoryId: number;
  categoryName?: string;
  imageUrl: string;
  requiresPrescription: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MedicineFormData {
  name: string;
  genericName: string;
  description: string;
  manufacturer: string;
  price: number;
  discountPrice: number | null;
  stockQuantity: number;
  dosageForm: string;
  strength: string;
  categoryId: number;
  imageUrl: string;
  requiresPrescription: boolean;
  isActive: boolean;
}