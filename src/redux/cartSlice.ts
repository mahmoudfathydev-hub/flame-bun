import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: string;
  name: string;
  customizations: string[];
  quantity: number;
  price: number;
  image?: string;
  extras?: string[];
}

export interface ToastItem {
  id: string;
  name: string;
  price?: number;
  image?: string;
  timestamp: number;
  message?: string;
  type?: "cart" | "favorite" | "info";
}

interface CartState {
  items: CartItem[];
  toastItems: ToastItem[];
  appliedCoupon: string | null;
  couponDiscount: number;
}

// Load cart from localStorage
const loadCartFromStorage = (): CartItem[] => {
  if (typeof window !== "undefined") {
    const savedCart = localStorage.getItem("flame-bun-cart");
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (error) {
        console.error("Error parsing cart from localStorage:", error);
        return [];
      }
    }
  }
  return [];
};

const initialState: CartState = {
  items: loadCartFromStorage(),
  toastItems: [],
  appliedCoupon: null,
  couponDiscount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      // Add to toast
      // Add to toast
      state.toastItems.push({
        id: action.payload.id,
        name: action.payload.name,
        price: action.payload.price,
        image: action.payload.image,
        timestamp: Date.now(),
        type: "cart",
        message: "Added to cart",
      });

      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; change: number }>,
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, item.quantity + action.payload.change);
      }
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    updateItem: (state, action: PayloadAction<CartItem>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    applyCoupon: (
      state,
      action: PayloadAction<{ code: string; discount: number }>,
    ) => {
      state.appliedCoupon = action.payload.code;
      state.couponDiscount = action.payload.discount;
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
      state.couponDiscount = 0;
      // Save to localStorage
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("flame-bun-cart", JSON.stringify(state.items));
        } catch (error) {
          console.error("Error saving cart to localStorage:", error);
        }
      }
    },
    addToast: (state, action: PayloadAction<Omit<ToastItem, "timestamp">>) => {
      state.toastItems.push({
        ...action.payload,
        timestamp: Date.now(),
      });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toastItems = state.toastItems.filter(
        (item) => item.id !== action.payload,
      );
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  updateItem,
  clearCart,
  applyCoupon,
  removeCoupon,
  removeToast,
  addToast,
} = cartSlice.actions;

export default cartSlice.reducer;
