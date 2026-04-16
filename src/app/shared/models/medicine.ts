export interface Medicine {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  requiresPrescription: boolean;
}

export interface CartItem extends Medicine {
  quantity: number;
}