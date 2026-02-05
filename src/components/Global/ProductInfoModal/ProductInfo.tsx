import React from "react";

interface ProductInfoProps {
  item: {
    ingredients?: string[];
    allergens?: string[];
    dietary?: string[];
  };
}

const ProductInfo: React.FC<ProductInfoProps> = ({ item }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {item.ingredients && item.ingredients.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Ingredients</h3>
          <div className="flex flex-wrap gap-2">
            {item.ingredients.map((ingredient, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>
      )}

      {item.allergens && item.allergens.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Allergens</h3>
          <div className="flex flex-wrap gap-2">
            {item.allergens.map((allergen, index) => (
              <span
                key={index}
                className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                ⚠️ {allergen}
              </span>
            ))}
          </div>
        </div>
      )}

      {item.dietary && item.dietary.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Dietary Information</h3>
          <div className="flex flex-wrap gap-2">
            {item.dietary.map((dietary, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                ✓ {dietary}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductInfo;
