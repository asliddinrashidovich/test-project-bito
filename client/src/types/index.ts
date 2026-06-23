export type UserRole = 'admin' | 'cashier';

export interface AuthUser {
  userId: string;
  tenantId: string;
  role: UserRole;
}

export interface Product {
  _id: string;
  id: string;
  name: string;
  sku: string;
  salePrice: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  name: string;
  salePrice: number;
  quantity: number;
  stock: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  salePrice: number;
}

export interface Order {
  id: string;
  status: 'pending_payment' | 'paid';
  total: number;
  items: OrderItem[];
  createdAt?: string;
}

export interface Receipt {
  id: string;
  status: 'pending_payment' | 'paid';
  total: number;
  items: OrderItem[];
  createdAt: string;
}

export interface SalesReport {
  topProducts: { _id: string; name: string; quantity: number }[];
  totals: { revenue: number; margin: number }[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
}
