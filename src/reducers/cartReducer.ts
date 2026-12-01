type CartProduct = {
  thumbnail?: string;
  id: string;
  name: string;
  price: number;
};

export type CartItem = {
  thumbnail?: string;
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type CartState = {
  items: CartItem[];
};

export type CartAction =
  | { type: "ADD_ITEM"; payload: CartProduct }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "INCREASE_QUANTITY"; payload: { id: string } }
  | { type: "DECREASE_QUANTITY"; payload: { id: string } }
  | { type: "CLEAR_CART" }
  | { type: "SYNC_CART"; payload: CartState };

export const initialCartState: CartState = {
  items: [],
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const itemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (itemIndex > -1) {
        const updatedItems = state.items.map((item, index) =>
          index === itemIndex ? { ...item, quantity: item.quantity + 1 } : item,
        );

        return { ...state, items: updatedItems };
      } else {
        const newItem: CartItem = {
          ...action.payload,
          quantity: 1,
        };
        return { ...state, items: [...state.items, newItem] };
      }
    }
    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    }
    case "INCREASE_QUANTITY": {
      const itemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (itemIndex > -1) {
        const updatedItems = state.items.map((item, index) =>
          index === itemIndex ? { ...item, quantity: item.quantity + 1 } : item,
        );

        return { ...state, items: updatedItems };
      }
      return state;
    }

    case "DECREASE_QUANTITY": {
      const itemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (itemIndex > -1) {
        const updatedItems = state.items.map((item, index) =>
          index === itemIndex && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
        return { ...state, items: updatedItems };
      }
      return state;
    }
    case "CLEAR_CART": {
      return { ...state, items: [] };
    }
    case "SYNC_CART": {
      return action.payload;
    }
    default:
      return state;
  }
}
