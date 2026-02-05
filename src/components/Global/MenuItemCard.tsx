import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  openProductModal,
} from "@/redux/menuSlice";
import { addToCart as addToCartAction, addToast } from "@/redux/cartSlice";
import { useReduxFavorites } from "@/hooks/useReduxFavorites";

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

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const dispatch = useDispatch();
  const { toggleFavorite, isFavorite: checkIsFavorite } = useReduxFavorites();
  const isFavorite = checkIsFavorite(item.id);

  const getSpiceColor = (level?: string) => {
    switch (level) {
      case "Mild":
        return "text-green-500";
      case "Medium":
        return "text-yellow-500";
      case "Hot":
        return "text-orange-500";
      case "Extreme":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  const getSpiceIcon = (level?: string) => {
    switch (level) {
      case "Mild":
        return "🌶️";
      case "Medium":
        return "🌶️🌶️";
      case "Hot":
        return "🌶️🌶️🌶️";
      case "Extreme":
        return "🔥🔥🔥";
      default:
        return "";
    }
  };

  const handleCardClick = () => {
    dispatch(openProductModal(item));
  };

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl relative group cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/burger5.png"; // Fallback image
          }}
        />
        {item.spiceLevel && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
            <span
              className={`text-sm font-bold ${getSpiceColor(item.spiceLevel)}`}
            >
              {getSpiceIcon(item.spiceLevel)} {item.spiceLevel}
            </span>
          </div>
        )}
        {item.isBestSeller && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            ⭐ Best Seller
          </div>
        )}

        {/* Hover Icons */}
        {/* Hover Icons */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-4 opacity-0 group-hover:right-4 group-hover:opacity-100 transition-all duration-300 ease-out flex flex-col gap-2">
          <button
            className={`bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg transition-all duration-200 ${isFavorite ? "bg-red-50 hover:bg-red-100" : "hover:bg-red-50 hover:scale-110"}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(item.id);
              if (!isFavorite) {
                dispatch(addToast({
                  id: Date.now().toString(),
                  name: item.name,
                  image: item.image,
                  message: "Added to favorites",
                  type: "favorite"
                }));
              } else {
                dispatch(addToast({
                  id: Date.now().toString(),
                  name: item.name,
                  image: item.image,
                  message: "Removed from favorites",
                  type: "info"
                }));
              }
            }}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <svg
              className={`w-5 h-5 ${isFavorite ? "text-red-600 fill-red-600" : "text-gray-400 hover:text-red-500"}`}
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
          <button
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-blue-50 hover:scale-110 transition-all duration-200"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(
                addToCartAction({
                  id: item.id.toString(),
                  name: item.name,
                  customizations: [],
                  quantity: 1,
                  price: item.price,
                  image: item.image,
                }),
              );
            }}
            title="Add to cart"
          >
            <svg
              className="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-black text-red-600 flex-1">
            {item.name}
          </h3>
          <span className="text-xl font-bold text-red-600 ml-2">
            ${item.price}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {item.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {item.category}
          </span>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-all duration-300"
            onClick={(e) => {
              e.stopPropagation();
              dispatch(
                addToCartAction({
                  id: item.id.toString(),
                  name: item.name,
                  customizations: [],
                  quantity: 1,
                  price: item.price,
                  image: item.image,
                }),
              );
            }}
          >
            Order Now
          </button>
        </div>
      </div>
    </div >
  );
};

export default MenuItemCard;
