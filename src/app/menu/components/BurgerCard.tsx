import React from "react";
import { useDispatch } from "react-redux";
import { addToCart as addToCartAction, addToast } from "../../../redux/cartSlice";
import { useReduxFavorites } from "../../../hooks/useReduxFavorites";

interface Burger {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel: string;
  isBestSeller?: boolean;
}

interface BurgerCardProps {
  burger: Burger;
}

const BurgerCard: React.FC<BurgerCardProps> = ({ burger }) => {
  const dispatch = useDispatch();
  const { toggleFavorite, isFavorite } = useReduxFavorites();

  const handleAddToCart = () => {
    dispatch(
      addToCartAction({
        id: burger.id.toString(),
        name: burger.name,
        customizations: [],
        quantity: 1,
        price: burger.price,
        image: burger.image,
      }),
    );

    // Also add to favorites if not already there
    if (!isFavorite(burger.id)) {
      toggleFavorite(burger.id);
      console.log(`✅ ${burger.name} added to cart and favorites!`);
    } else {
      console.log(`🛒 ${burger.name} added to cart`);
    }
  };

  const handleToggleFavorite = () => {
    const isNowFavorite = toggleFavorite(burger.id);
    console.log(
      `${isNowFavorite ? "Added" : "Removed"} ${burger.name} ${isNowFavorite ? "to" : "from"} favorites`,
    );

    // Show visual feedback
    if (isNowFavorite) {
      dispatch(addToast({
        id: Date.now().toString(),
        name: burger.name,
        image: burger.image,
        message: "Added to favorites",
        type: "favorite"
      }));
    } else {
      dispatch(addToast({
        id: Date.now().toString(),
        name: burger.name,
        image: burger.image,
        message: "Removed from favorites",
        type: "info"
      }));
    }
  };

  const getSpiceColor = (level: string) => {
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

  const getSpiceIcon = (level: string) => {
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

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl relative group">
      <div className="relative">
        <img
          src={burger.image}
          alt={burger.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/images/burger5.png"; // Fallback image
          }}
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <span
            className={`text-sm font-bold ${getSpiceColor(burger.spiceLevel)}`}
          >
            {getSpiceIcon(burger.spiceLevel)} {burger.spiceLevel}
          </span>
        </div>
        {burger.isBestSeller && (
          <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            ⭐ Best Seller
          </div>
        )}

        {/* Hover Icons */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-4 opacity-0 group-hover:right-4 group-hover:opacity-100 transition-all duration-300 ease-out flex flex-col gap-2">
          <button
            className={`bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:scale-110 transition-all duration-200 ${isFavorite(burger.id)
              ? "bg-red-50 ring-2 ring-red-300"
              : "hover:bg-red-50"
              }`}
            onClick={(e) => {
              e.stopPropagation();
              handleToggleFavorite();
            }}
            title={
              isFavorite(burger.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <svg
              className={`w-5 h-5 transition-all duration-200 ${isFavorite(burger.id)
                ? "text-red-600 scale-110"
                : "text-red-500 hover:scale-110"
                }`}
              fill={isFavorite(burger.id) ? "currentColor" : "none"}
              stroke={isFavorite(burger.id) ? "none" : "currentColor"}
              strokeWidth="2"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clipRule="evenodd"
              />
            </svg>
            {isFavorite(burger.id) && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            )}
          </button>
          <button
            className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-blue-50 hover:scale-110 transition-all duration-200"
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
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
            {burger.name}
          </h3>
          <span className="text-xl font-bold text-red-600 ml-2">
            ${burger.price}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {burger.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {burger.category}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-all duration-300 flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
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
            {isFavorite(burger.id) ? "Order Now" : "Order & Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BurgerCard;
