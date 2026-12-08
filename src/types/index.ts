export interface Category {
  id: number;
  slug: string;
  name: string;
  kind: "menu" | "shop";
  description: string;
  image: string;
  sort: number;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  category_id: number;
  stock: number;
  is_featured: boolean;
  is_bestseller: boolean;
  is_active: boolean;
  badge: string;
  category_slug?: string;
  category_name?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "admin";
  created_at: string;
}

export type OrderStatus =
  | "confirmed"
  | "processing"
  | "preparation"
  | "dispatched"
  | "out_for_delivery"
  | "delivered";

export type PaymentStatus = "pending" | "paid" | "pay_on_delivery" | "failed";

export interface OrderEvent {
  id: number;
  order_id: number;
  status: string;
  note: string | null;
  created_at: string;
}

export interface OrderItemRow {
  id: number;
  order_id: number;
  product_id: number | null;
  product_name: string;
  unit_price: number;
  quantity: number;
  line_total: number;
  image?: string;
  slug?: string;
}

export interface Order {
  id: number;
  order_number: string;
  user_id: number | null;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  instructions: string | null;
  delivery_type: "delivery" | "pickup";
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: OrderStatus;
  payment_method: string;
  payment_status: PaymentStatus;
  payment_reference: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItemRow[];
  events?: OrderEvent[];
}

export interface Enquiry {
  id: number;
  type: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  subject: string | null;
  message: string;
  meta: string | null;
  status: string;
  created_at: string;
}

export interface Promotion {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  discount_label: string;
  cta_label: string;
  cta_href: string;
  is_active: boolean;
  sort: number;
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  unit: string;
  qty: number;
  stock: number;
}
