"use client";

import { useEffect, useMemo } from "react";
import FavoritesItems from "../../components/Sections/FavoritesItems";
import EmptyFavorites from "../../components/Sections/EmptyFavorites";
import burgersData from "../../data/burgers.json";
import sidesData from "../../data/sides.json";
import drinksData from "../../data/drinks.json";
import dessertsData from "../../data/desserts.json";
import { useReduxFavorites } from "../../hooks/useReduxFavorites";
import { useDispatch } from "react-redux";
import { addToCart, addToast } from "../../redux/cartSlice";

export default function FavoritesPage() {
  const {
    getFavoriteItems,
    removeFromFavorites,
    favoriteIds,
    items,
    loading,
    error,

  } = useReduxFavorites();

  // Get favorite items from all product data
  const allProducts = useMemo(() => {
    return [
      ...burgersData,
      ...sidesData,
      ...drinksData,
      ...dessertsData,
    ];
  }, []);

  const favoritesList = useMemo(
    () => getFavoriteItems(allProducts as any),
    [getFavoriteItems, allProducts]
  );

  const handleRemoveFavorite = (id: number) => {
    removeFromFavorites(id);
  };

  const dispatch = useDispatch();

  const handleAddToCart = (item: any) => {
    dispatch(addToCart({
      id: item.id.toString(),
      name: item.name,
      customizations: [],
      quantity: 1,
      price: item.price,
      image: item.image,
    }));
  };



  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading favorites...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error loading favorites: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            My Favorites
          </h1>
          <p className="text-gray-600">
            Your favorite burgers saved for quick ordering
          </p>

        </div>

        {favoritesList.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <FavoritesItems
            items={favoritesList}
            onRemoveFavorite={handleRemoveFavorite}
            onAddToCart={handleAddToCart}
          />
        )}
      </div>
    </div>
  );
}
