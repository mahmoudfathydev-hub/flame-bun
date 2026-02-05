import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import burgersData from "@/data/burgers.json";
import sidesData from "@/data/sides.json";
import drinksData from "@/data/drinks.json";
import dessertsData from "@/data/desserts.json";

interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: string;
  isBestSeller?: boolean;
  ingredients?: string[];
  nutrition?: Nutrition;
  allergens?: string[];
  dietary?: string[];
  prepTime?: string;
  servingSize?: string;
  customizations?: string[];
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
  productModal: {
    isOpen: boolean;
    selectedProduct: MenuItem | null;
  };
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
  productModal: {
    isOpen: false,
    selectedProduct: null,
  },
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
    // toggleFavorite removed - using favoritesSlice instead
    openProductModal: (state, action: PayloadAction<MenuItem>) => {
      state.productModal.isOpen = true;
      state.productModal.selectedProduct = action.payload;
    },
    closeProductModal: (state) => {
      state.productModal.isOpen = false;
      state.productModal.selectedProduct = null;
    },
  },
});

export const {
  setCurrentCategory,
  setSearchTerm,
  setSelectedCategory,
  setSelectedSpiceLevel,
  setCurrentPage,
  // toggleFavorite,
  openProductModal,
  closeProductModal,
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

// export const selectFavorites = (state: { menu: MenuState }) => state.menu.favorites;
export const selectProductModal = (state: { menu: MenuState }) =>
  state.menu.productModal;
