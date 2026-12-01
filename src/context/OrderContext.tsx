import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Order } from "../types/order";
import {
  ORDER_STORAGE_KEY,
  loadOrders,
  saveOrders,
} from "../utils/orderStorage";

type OrderContextType = {
  orders: Order[];
  placeOrder: (order: Order) => void;
  cancelOrder: (orderId: string) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(loadOrders);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === ORDER_STORAGE_KEY) {
        setOrders(loadOrders());
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const placeOrder = useCallback((newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  }, []);

  const cancelOrder = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "Cancelled" } : order,
      ),
    );
  }, []);

  const value = useMemo(
    () => ({ orders, placeOrder, cancelOrder }),
    [orders, placeOrder, cancelOrder],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
