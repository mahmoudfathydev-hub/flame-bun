"use client";

import { Minus, Plus, Trash2, Edit } from "lucide-react";
import Image from "next/image";
import { CartItem } from "../../redux/cartSlice";

interface CartItemsProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, change: number) => void;
  onRemoveItem: (id: string) => void;
  onEditItem: (item: CartItem) => void;
}

export default function CartItems({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onEditItem,
}: CartItemsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm font-medium text-gray-600">
        <div className="col-span-6">Product</div>
        <div className="col-span-3 text-center">Quantity</div>
        <div className="col-span-3 text-right">Price</div>
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          className="grid grid-cols-12 gap-4 py-4 border-b border-gray-100"
        >
          <div className="col-span-6">
            <div className="flex items-start space-x-3">
              {item.image && (
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              )}
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {item.customizations.length > 0 &&
                    `${item.customizations.join(", ")} • `}
                  {item.extras &&
                    item.extras.length > 0 &&
                    item.extras.join(", ")}
                  {item.customizations.length === 0 &&
                    (!item.extras || item.extras.length === 0) &&
                    "Standard"}
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-3">
            <div className="flex items-center justify-center space-x-2">
              <button
                onClick={() => onUpdateQuantity(item.id, -1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium">
                {item.quantity}
              </span>
              <button
                onClick={() => onUpdateQuantity(item.id, 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="col-span-3 flex items-center justify-end space-x-2">
            <span className="font-semibold text-gray-900">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <button
              onClick={() => onEditItem(item)}
              className="text-gray-400 hover:text-blue-600"
              title="Edit item"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onRemoveItem(item.id)}
              className="text-gray-400 hover:text-red-600"
              title="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
