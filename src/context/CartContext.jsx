import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "product-explorer-cart";

/**
 * Reducer: a pure function (state, action) => newState.
 * State is an array of items: { id, title, price, thumbnail, quantity }.
 */
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const { product, quantity } = action.payload;
      const existing = state.find((item) => item.id === product.id);
      if (existing) {
        // Already in cart: increase its quantity instead of adding a duplicate row
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...state,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity,
        },
      ];
    }
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload.id);

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter((item) => item.id !== id);
      return state.map((item) => (item.id === id ? { ...item, quantity } : item));
    }
    case "CLEAR":
      return [];

    default:
      return state;
  }
}

/** Read the saved cart once, when the app first loads. */
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return []; // corrupted JSON or storage blocked
  }
}

export function CartProvider({ children }) {
  // Third argument is a lazy initializer: it runs only on the first render
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  // Persistence: save to localStorage every time the cart changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage full or blocked: the cart still works, just not saved */
    }
  }, [cart]);

  // Derived values (calculated from state, not stored)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Small helper functions so components don't have to build action objects
  const addToCart = (product, quantity = 1) =>
    dispatch({ type: "ADD", payload: { product, quantity } });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: { id } });
  const updateQuantity = (id, quantity) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const value = {
    cart,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Custom hook so components write useCart() instead of useContext(CartContext). */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
