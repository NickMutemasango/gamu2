export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  allergens: string[];
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: number;
  customerName: string;
  items: CartItem[];
  total: string;
  status: string;
  timestamp: string;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  name: string;
}

export interface AdminCredentials {
  username: string;
  password: string;
}