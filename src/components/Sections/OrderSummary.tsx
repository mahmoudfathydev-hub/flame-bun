"use client";

import { ChevronRight, Check, Lock, ShoppingBag } from "lucide-react";

interface OrderSummaryProps {
  subtotal: number;
  deliveryFee: number;
  taxes: number;
  total: number;
  discountAmount: number;
  discountPercentage: number;
  promoCode: string;
  onPromoCodeChange: (code: string) => void;
  onApplyPromo: () => void;
}

export default function OrderSummary({
  subtotal,
  deliveryFee,
  taxes,
  total,
  discountAmount,
  discountPercentage,
  promoCode,
  onPromoCodeChange,
  onApplyPromo,
}: OrderSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount ({(discountPercentage * 100).toFixed(0)}%)</span>
            <span>-${discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span className="flex items-center">
            Delivery Fee
            <span className="ml-1 text-gray-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </span>
          <span>${deliveryFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Est. Taxes</span>
          <span>${taxes.toFixed(2)}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4 mb-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-red-600">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => onPromoCodeChange(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Promo code"
          />
          <button
            onClick={onApplyPromo}
            className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>

      <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
        <span>Proceed to Checkout</span>
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="flex items-center justify-center space-x-6 mt-6 text-gray-500">
        <div className="flex items-center space-x-1">
          <Check className="w-4 h-4" />
          <span className="text-xs">Secure</span>
        </div>
        <div className="flex items-center space-x-1">
          <Lock className="w-4 h-4" />
          <span className="text-xs">Encrypted</span>
        </div>
        <div className="flex items-center space-x-1">
          <ShoppingBag className="w-4 h-4" />
          <span className="text-xs">Fast</span>
        </div>
      </div>
    </div>
  );
}
