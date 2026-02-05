import React, { useState } from "react";
import NutritionInfo from "./ProductInfoModal/NutritionInfo";
import ProductInfo from "./ProductInfoModal/ProductInfo";
import CustomizationOptions from "./ProductInfoModal/CustomizationOptions";
import ActionButtons from "./ProductInfoModal/ActionButtons";

interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  selected: boolean;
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
  nutrition?: any;
  allergens?: string[];
  dietary?: string[];
  prepTime?: string;
  servingSize?: string;
  customizations?: string[];
}

interface ProductInfoModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductInfoModal: React.FC<ProductInfoModalProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  const [selectedCustomizations, setSelectedCustomizations] = useState<
    CustomizationOption[]
  >([]);

  if (!isOpen || !item) return null;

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

  const calculateAdditionalPrice = () => {
    return selectedCustomizations.reduce(
      (total, option) => total + option.price,
      0,
    );
  };

  const handleCustomizationChange = (options: CustomizationOption[]) => {
    setSelectedCustomizations(options);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-200"
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header Image */}
        <div className="relative h-64 md:h-80">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/images/burger5.png";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {item.isBestSeller && (
              <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                ⭐ Best Seller
              </div>
            )}
            {item.spiceLevel && (
              <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                <span
                  className={`text-sm font-bold ${getSpiceColor(item.spiceLevel)}`}
                >
                  {getSpiceIcon(item.spiceLevel)} {item.spiceLevel}
                </span>
              </div>
            )}
          </div>

          {/* Title and Price Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
              {item.name}
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-2xl md:text-3xl font-bold text-white">
                ${item.price}
              </span>
              {item.prepTime && (
                <span className="text-white/90 text-sm">
                  ⏱️ {item.prepTime}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Description
            </h3>
            <p className="text-gray-600">{item.description}</p>
          </div>

          {/* Product Info (Ingredients, Allergens, Dietary) */}
          <ProductInfo item={item} />

          {/* Nutrition Information */}
          <NutritionInfo
            nutrition={item.nutrition}
            servingSize={item.servingSize}
          />

          {/* Customization Options */}
          <CustomizationOptions
            customizations={item.customizations}
            onCustomizationChange={handleCustomizationChange}
          />

          {/* Action Buttons */}
          <ActionButtons
            item={item}
            additionalPrice={calculateAdditionalPrice()}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductInfoModal;
