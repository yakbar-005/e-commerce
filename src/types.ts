export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  stock: number;
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
