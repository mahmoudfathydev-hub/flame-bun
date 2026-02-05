"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Your cart is empty
      </h2>
      <p className="text-gray-600 mb-6">
        Looks like you haven't added any delicious items yet
      </p>
      <Link
        href="/menu"
        className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
      >
        Browse Menu
      </Link>
    </div>
  );
}
