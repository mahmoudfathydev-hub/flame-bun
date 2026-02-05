"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Image from "next/image";
import { X } from "lucide-react";
import { RootState } from "../../redux/store";
import { removeToast } from "../../redux/cartSlice";

export default function Toaster() {
  const dispatch = useDispatch();
  const toastItems = useSelector((state: RootState) => state.cart.toastItems);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      toastItems.forEach((item) => {
        if (now - item.timestamp > 3000) {
          dispatch(removeToast(item.id));
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dispatch, toastItems]);

  if (toastItems.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toastItems.map((item) => (
        <div
          key={`${item.id}-${item.timestamp}`}
          className="bg-white rounded-lg shadow-lg border border-gray-200 p-3 min-w-80 animate-in slide-in-from-bottom-2"
        >
          <div className="flex items-center space-x-3">
            {item.image && (
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            )}
            <div className="flex-1">
              <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
              {item.price && (
                <p className="text-red-600 font-medium text-sm">
                  ${item.price.toFixed(2)}
                </p>
              )}
              <p className={`text-xs ${item.type === 'favorite' ? 'text-red-600' : 'text-green-600'}`}>
                {item.message || "Added to cart"}
              </p>
            </div>
            <button
              onClick={() => dispatch(removeToast(item.id))}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
