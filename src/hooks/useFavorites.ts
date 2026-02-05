"use client";

import { useState, useEffect } from "react";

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

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");
    console.log("Loading favorites from localStorage:", storedFavorites);
    if (storedFavorites) {
      const parsed = JSON.parse(storedFavorites);
      console.log("Parsed favorites:", parsed);
      setFavorites(parsed);
    }
  }, []);

  const addToFavorites = (id: number) => {
    const newFavorites = [...favorites, id];
    console.log("Adding to favorites:", id, "New list:", newFavorites);
    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  const removeFromFavorites = (id: number) => {
    const newFavorites = favorites.filter((favId) => favId !== id);
    console.log("Removing from favorites:", id, "New list:", newFavorites);
    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      removeFromFavorites(id);
      return false;
    } else {
      addToFavorites(id);
      return true;
    }
  };

  const isFavorite = (id: number) => {
    return favorites.includes(id);
  };

  const getFavoriteItems = (allItems: FavoriteItem[]): FavoriteItem[] => {
    console.log("getFavoriteItems called with:");
    console.log("- favorites IDs:", favorites);
    console.log("- allItems count:", allItems.length);
    console.log("- first few items:", allItems.slice(0, 3));

    const filtered = allItems.filter((item) => {
      const isFav = favorites.includes(item.id);
      console.log(
        `Item ${item.id} (${item.name}): ${isFav ? "FAVORITE" : "not favorite"}`,
      );
      return isFav;
    });

    console.log("Filtered result:", filtered);
    return filtered;
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getFavoriteItems,
  };
};
