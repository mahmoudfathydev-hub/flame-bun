import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface FavoriteItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel: string;
  isBestSeller: boolean;
}

interface FavoritesState {
  items: FavoriteItem[];
  favoriteIds: number[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  items: [],
  favoriteIds: [],
  loading: false,
  error: null,
};

// Load favorites from localStorage
export const loadFavorites = createAsyncThunk(
  "favorites/loadFavorites",
  async () => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  },
);

// Add test favorites action
export const addTestFavorites = createAsyncThunk(
  "favorites/addTestFavorites",
  async () => {
    const testIds = [1, 2, 3];
    localStorage.setItem("favorites", JSON.stringify(testIds));
    return testIds;
  },
);
const saveFavorites = (favoriteIds: number[]) => {
  localStorage.setItem("favorites", JSON.stringify(favoriteIds));
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const itemId = action.payload;
      if (!state.favoriteIds.includes(itemId)) {
        state.favoriteIds.push(itemId);
        saveFavorites(state.favoriteIds);
      }
    },
    removeFromFavorites: (state, action) => {
      const itemId = action.payload;
      state.favoriteIds = state.favoriteIds.filter((id) => id !== itemId);
      state.items = state.items.filter((item) => item.id !== itemId);
      saveFavorites(state.favoriteIds);
    },
    toggleFavorite: (state, action) => {
      const itemId = action.payload;
      if (state.favoriteIds.includes(itemId)) {
        state.favoriteIds = state.favoriteIds.filter((id) => id !== itemId);
        state.items = state.items.filter((item) => item.id !== itemId);
      } else {
        state.favoriteIds.push(itemId);
      }
      saveFavorites(state.favoriteIds);
    },
    setFavoriteItems: (state, action) => {
      state.items = action.payload;
    },
    clearFavorites: (state) => {
      state.favoriteIds = [];
      state.items = [];
      saveFavorites([]);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.favoriteIds = action.payload;
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load favorites";
      })
      .addCase(addTestFavorites.fulfilled, (state, action) => {
        state.favoriteIds = action.payload;
      });
  },
});

export const {
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  setFavoriteItems,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
