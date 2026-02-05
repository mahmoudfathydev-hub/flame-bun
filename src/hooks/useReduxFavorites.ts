"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useCallback } from "react";
import { RootState, AppDispatch } from "../redux/store";
import {
  loadFavorites,
  addTestFavorites,
  addToFavorites,
  removeFromFavorites,
  toggleFavorite,
  setFavoriteItems,
  clearFavorites,
} from "../redux/favoritesSlice";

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

export const useReduxFavorites = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, favoriteIds, loading, error } = useSelector(
    (state: RootState) => state.favorites,
  );

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  const handleAddToFavorites = (id: number) => {
    dispatch(addToFavorites(id));
  };

  const handleRemoveFromFavorites = (id: number) => {
    dispatch(removeFromFavorites(id));
  };

  const handleToggleFavorite = (id: number): boolean => {
    const wasFavorite = isFavorite(id);
    dispatch(toggleFavorite(id));
    return !wasFavorite; // Return the new state
  };

  const isFavorite = (id: number) => {
    return favoriteIds.includes(id);
  };

  const getFavoriteItems = useCallback((allItems: FavoriteItem[]): FavoriteItem[] => {
    const favoriteItems = allItems.filter((item) =>
      favoriteIds.includes(item.id),
    );
    // Removed dispatch(setFavoriteItems(favoriteItems)) to avoid side-effects during render
    return favoriteItems;
  }, [favoriteIds]);

  const handleClearFavorites = () => {
    dispatch(clearFavorites());
  };

  const handleAddTestFavorites = () => {
    dispatch(addTestFavorites());
  };

  return {
    items,
    favoriteIds,
    loading,
    error,
    addToFavorites: handleAddToFavorites,
    removeFromFavorites: handleRemoveFromFavorites,
    toggleFavorite: handleToggleFavorite,
    addTestFavorites: handleAddTestFavorites,
    isFavorite,
    getFavoriteItems,
    clearFavorites: handleClearFavorites,
  };
};
