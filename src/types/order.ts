import type { CartItem } from "../reducers/cartReducer";

export type OrderStatus = "Pending" | "Shipped" | "Delivered" | "Cancelled";

export type Order = {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  customer: { name: string; email: string; phone: string; country: string };
};
