"use client";

import { Heart } from "lucide-react";
import Link from "next/link";

export default function EmptyFavorites() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-12 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-gray-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          No favorites yet
        </h2>
        
        <p className="text-gray-600 mb-6">
          Start adding your favorite burgers to build your personal collection. 
          You can quickly access and reorder your most-loved items from here.
        </p>

        <div className="space-y-3">
          <Link
            href="/menu/burgers"
            className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Browse Menu
          </Link>
          
          <div className="text-sm text-gray-500">
            <p>💡 Tip: Click the heart icon on any burger to add it to favorites</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Why add favorites?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-red-600">⚡</span>
              </div>
              <p className="text-gray-600">Quick reordering</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-red-600">🎯</span>
              </div>
              <p className="text-gray-600">Personalized menu</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-red-600">💝</span>
              </div>
              <p className="text-gray-600">Save your favorites</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
