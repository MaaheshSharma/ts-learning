import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  cartReducer,
  initialCartState,
  type CartAction,
  type CartState,
} from "../reducers/cartReducer";
import {
  CART_STORAGE_KEY,
  loadCartState,
  saveCartState,
} from "../utils/cartStorage";

type CartContextValue = {
  cartState: CartState;
  dispatch: Dispatch<CartAction>;
  totalItemCount: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CartDispatchContext = createContext<Dispatch<CartAction> | undefined>(
  undefined,
);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartState, dispatch] = useReducer(
    cartReducer,
    initialCartState,
    loadCartState,
  );

  // Ek hi pass me totalItemCount aur rounded subtotal calculate karo
  const { totalItemCount, subtotal } = useMemo(() => {
    const totals = cartState.items.reduce(
      (acc, item) => ({
        totalItemCount: acc.totalItemCount + item.quantity,
        subtotal: acc.subtotal + item.price * item.quantity,
      }),
      { totalItemCount: 0, subtotal: 0 },
    );
    return {
      totalItemCount: totals.totalItemCount,
      subtotal: Math.round(totals.subtotal * 100) / 100,
    };
  }, [cartState.items]);

  useEffect(() => {
    saveCartState(cartState);
  }, [cartState]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        dispatch({ type: "SYNC_CART", payload: loadCartState(initialCartState) });
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const contextValue = useMemo(
    () => ({ cartState, dispatch, totalItemCount, subtotal }),
    [cartState, totalItemCount, subtotal],
  );

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
    </CartDispatchContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCartDispatch() {
  const dispatch = useContext(CartDispatchContext);
  if (!dispatch) {
    throw new Error("useCartDispatch must be used within a CartProvider");
  }
  return dispatch;
}
