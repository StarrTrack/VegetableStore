export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  weight?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
