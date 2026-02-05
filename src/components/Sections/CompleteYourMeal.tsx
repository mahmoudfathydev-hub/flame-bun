"use client";

import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import Image from "next/image";
import { Plus } from "lucide-react";
import { addToCart as addToCartAction } from "../../redux/cartSlice";
import desserts from "../../data/desserts.json";
import sides from "../../data/sides.json";
import drinks from "../../data/drinks.json";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export default function CompleteYourMeal() {
  const dispatch = useDispatch();
  const [suggestedItems, setSuggestedItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    // Get random items from each category (1 dessert, 1 side, 2 drinks)
    const randomDessert = desserts[Math.floor(Math.random() * desserts.length)];
    const randomSide = sides[Math.floor(Math.random() * sides.length)];
    const randomDrinks = [...drinks]
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);

    const items = [randomDessert, randomSide, ...randomDrinks];
    setSuggestedItems(items);
  }, []);

  const handleAddToCart = (item: MenuItem) => {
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
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Complete your meal?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {suggestedItems.map((item) => (
          <div key={item.id} className="text-center group">
            <div className="w-full h-20 bg-gray-100 rounded-lg mb-2 flex items-center justify-center group-hover:bg-gray-200 transition-colors relative">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-gray-400 text-sm">No Image</div>
              )}
              <button
                onClick={() => handleAddToCart(item)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                title="Add to cart"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <p className="text-sm font-medium text-gray-900">{item.name}</p>
            <p className="text-sm text-red-600">+${item.price.toFixed(2)}</p>
            <p className="text-xs text-gray-500">{item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
