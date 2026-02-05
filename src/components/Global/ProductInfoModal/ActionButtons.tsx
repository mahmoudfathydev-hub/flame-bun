import React from "react";
import { useDispatch, useSelector } from "react-redux";
// import { toggleFavorite, selectFavorites } from "@/redux/menuSlice";
import { addToCart as addToCartAction, addToast } from "@/redux/cartSlice";
import { useReduxFavorites } from "@/hooks/useReduxFavorites";

interface ActionButtonsProps {
  item: any;
  additionalPrice: number;
  onClose: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  item,
  additionalPrice,
  onClose,
}) => {
  const dispatch = useDispatch();
  const { toggleFavorite, isFavorite: checkIsFavorite } = useReduxFavorites();
  const isFavorite = checkIsFavorite(item.id);
  const finalPrice = item.price + additionalPrice;

  // Sweetness level state
  const [sweetnessLevel, setSweetnessLevel] = React.useState<
    "regular" | "less-sweet" | "extra-sweet"
  >("regular");

  // Products that should have sweetness level options
  const productsWithSweetness = [
    "Blue Cheese Blaze",
    // Add other product names that should have sweetness options here
  ];

  // Check if current product should show sweetness options
  const shouldShowSweetness = productsWithSweetness.includes(item.name);

  const handleAddToCart = () => {
    const customizations = [];

    // Add sweetness level to customizations only if applicable
    if (shouldShowSweetness && sweetnessLevel !== "regular") {
      customizations.push(
        sweetnessLevel === "less-sweet" ? "Less Sweet" : "Extra Sweet",
      );
    }

    dispatch(
      addToCartAction({
        id: item.id.toString(),
        name: item.name,
        customizations,
        quantity: 1,
        price: finalPrice,
        image: item.image,
      }),
    );
    onClose();
  };

  const setSweetness = (level: "regular" | "less-sweet" | "extra-sweet") => {
    setSweetnessLevel(level);
  };

  const handleToggleFavorite = () => {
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
  };

  return (
    <div className="space-y-4 pt-4 border-t">
      {/* Extras Selection */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900 mb-2">Choose Extras</h3>

        {/* Sweetness Level - Only show for specific products */}
        {shouldShowSweetness && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Sweetness Level</p>
            <div className="flex gap-2">
              <button
                onClick={() => setSweetness("less-sweet")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${sweetnessLevel === "less-sweet"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                Less Sweet
              </button>
              <button
                onClick={() => setSweetness("regular")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${sweetnessLevel === "regular"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                Regular
              </button>
              <button
                onClick={() => setSweetness("extra-sweet")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${sweetnessLevel === "extra-sweet"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
              >
                Extra Sweet
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleToggleFavorite}
          className={`flex-1 py-3 px-6 rounded-lg font-bold transition-all duration-300 flex items-center justify-center gap-2 ${isFavorite
            ? "bg-red-600 text-white hover:bg-red-700"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
        >
          <svg
            className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`}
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
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>

        <button
          onClick={handleAddToCart}
          className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-red-700 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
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
          Add to Cart - ${finalPrice.toFixed(2)}
        </button>
      </div>
    </div>
  );
};

export default ActionButtons;
