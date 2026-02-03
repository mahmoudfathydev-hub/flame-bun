import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import burgersData from "@/data/burgers.json";
import sidesData from "@/data/sides.json";
import drinksData from "@/data/drinks.json";
import dessertsData from "@/data/desserts.json";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: string;
  isBestSeller?: boolean;
}

interface MenuState {
  items: {
    burgers: MenuItem[];
    sides: MenuItem[];
    drinks: MenuItem[];
    desserts: MenuItem[];
  };
  currentCategory: string;
  searchTerm: string;
  selectedCategory: string;
  selectedSpiceLevel: string;
  currentPage: number;
  itemsPerPage: number;
  favorites: number[];
  cart: MenuItem[];
}

const initialState: MenuState = {
  items: {
    burgers: burgersData as MenuItem[],
    sides: sidesData,
    drinks: drinksData,
    desserts: dessertsData,
  },
  currentCategory: "burgers",
  searchTerm: "",
  selectedCategory: "All",
  selectedSpiceLevel: "All",
  currentPage: 1,
  itemsPerPage: 8,
  favorites: [],
  cart: [],
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setCurrentCategory: (state, action: PayloadAction<string>) => {
      state.currentCategory = action.payload;
      state.currentPage = 1; // Reset to page 1 when category changes
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setSelectedSpiceLevel: (state, action: PayloadAction<string>) => {
      state.selectedSpiceLevel = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const itemId = action.payload;
      if (state.favorites.includes(itemId)) {
        state.favorites = state.favorites.filter((id) => id !== itemId);
      } else {
        state.favorites.push(itemId);
      }
    },
    addToCart: (state, action: PayloadAction<MenuItem>) => {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        // If item exists, you could increment quantity here
        console.log("Item already in cart");
      } else {
        state.cart.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  setCurrentCategory,
  setSearchTerm,
  setSelectedCategory,
  setSelectedSpiceLevel,
  setCurrentPage,
  toggleFavorite,
  addToCart,
  removeFromCart,
  clearCart,
} = menuSlice.actions;

export default menuSlice.reducer;

// Selectors
export const selectCurrentItems = (state: { menu: MenuState }) => {
  const { currentCategory, items } = state.menu;
  return items[currentCategory as keyof typeof items] || [];
};

export const selectFilteredItems = (state: { menu: MenuState }) => {
  const {
    currentCategory,
    searchTerm,
    selectedCategory,
    selectedSpiceLevel,
    items,
  } = state.menu;
  const currentItems = items[currentCategory as keyof typeof items] || [];

  return currentItems.filter((item: MenuItem) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSpiceLevel =
      currentCategory === "burgers"
        ? selectedSpiceLevel === "All" ||
          (item.spiceLevel && item.spiceLevel === selectedSpiceLevel)
        : true;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSpiceLevel && matchesSearch;
  });
};

export const selectPaginatedItems = (state: { menu: MenuState }) => {
  const filteredItems = selectFilteredItems(state);
  const { currentPage, itemsPerPage } = state.menu;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  return {
    items: filteredItems.slice(indexOfFirstItem, indexOfLastItem),
    totalPages: Math.ceil(filteredItems.length / itemsPerPage),
    totalItems: filteredItems.length,
  };
};

export const selectFavorites = (state: { menu: MenuState }) =>
  state.menu.favorites;
export const selectCart = (state: { menu: MenuState }) => state.menu.cart;
export const selectCartTotal = (state: { menu: MenuState }) =>
  state.menu.cart.reduce((total, item) => total + item.price, 0);
export const selectCartCount = (state: { menu: MenuState }) =>
  state.menu.cart.length;
