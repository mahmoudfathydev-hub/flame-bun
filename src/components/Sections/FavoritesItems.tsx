"use client";

import { Heart, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

interface FavoriteItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: string;
  isBestSeller?: boolean;
}

interface FavoritesItemsProps {
  items: FavoriteItem[];
  onRemoveFavorite: (id: number) => void;
  onAddToCart: (item: FavoriteItem) => void;
}

export default function FavoritesItems({
  items,
  onRemoveFavorite,
  onAddToCart,
}: FavoritesItemsProps) {
  const getSpiceLevelColor = (level?: string) => {
    if (!level) return "hidden";

    switch (level.toLowerCase()) {
      case "mild":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hot":
        return "bg-orange-100 text-orange-800";
      case "extreme":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative">
              <div className="w-full h-48 bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              {item.isBestSeller && (
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  Best Seller
                </div>
              )}
              <button
                onClick={() => onRemoveFavorite(item.id)}
                className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition-colors"
                title="Remove from favorites"
              >
                <Heart className="w-4 h-4 text-red-600 fill-red-600" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 text-lg">
                  {item.name}
                </h3>
                <span className="text-lg font-bold text-red-600">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                  {item.category}
                </span>
                {item.spiceLevel && (
                  <span
                    className={`text-xs px-2 py-1 rounded ${getSpiceLevelColor(
                      item.spiceLevel
                    )}`}
                  >
                    {item.spiceLevel}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onAddToCart(item)}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  onClick={() => onRemoveFavorite(item.id)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Remove from favorites"
                >
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {items.length} {items.length === 1 ? "item" : "items"} in favorites
          </div>
          <div className="text-sm font-medium text-gray-900">
            Total value: ${items.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
          </div>
        </div>
      </div>
    </div >
  );
}
