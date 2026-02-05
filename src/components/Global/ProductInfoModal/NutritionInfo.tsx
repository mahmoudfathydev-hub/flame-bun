import React from "react";

interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

interface NutritionInfoProps {
  nutrition?: Nutrition;
  servingSize?: string;
}

const NutritionInfo: React.FC<NutritionInfoProps> = ({ nutrition, servingSize }) => {
  if (!nutrition) return null;

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">Nutrition Information</h3>
      {servingSize && (
        <p className="text-sm text-gray-500 mb-3">Serving Size: {servingSize}</p>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-red-600">{nutrition.calories}</div>
          <div className="text-xs text-gray-600">Calories</div>
        </div>
        <div className="bg-blue-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{nutrition.protein}g</div>
          <div className="text-xs text-gray-600">Protein</div>
        </div>
        <div className="bg-yellow-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-yellow-600">{nutrition.carbs}g</div>
          <div className="text-xs text-gray-600">Carbs</div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{nutrition.fat}g</div>
          <div className="text-xs text-gray-600">Fat</div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">{nutrition.fiber}g</div>
          <div className="text-xs text-gray-600">Fiber</div>
        </div>
        <div className="bg-orange-50 p-3 rounded-lg text-center">
          <div className="text-2xl font-bold text-orange-600">{nutrition.sodium}mg</div>
          <div className="text-xs text-gray-600">Sodium</div>
        </div>
      </div>
    </div>
  );
};

export default NutritionInfo;
