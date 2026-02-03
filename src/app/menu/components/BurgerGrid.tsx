import React from "react";
import BurgerCard from "./BurgerCard";

interface Burger {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel: string;
}

interface BurgerGridProps {
  burgers: Burger[];
}

const BurgerGrid: React.FC<BurgerGridProps> = ({ burgers }) => {
  if (burgers.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-2xl text-gray-400 mb-4">No burgers found</p>
        <p className="text-gray-500">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {burgers.map((burger) => (
        <BurgerCard key={burger.id} burger={burger} />
      ))}
    </div>
  );
};

export default BurgerGrid;
