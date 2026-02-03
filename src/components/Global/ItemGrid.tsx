import React from "react";
import MenuItemCard from "../Global/MenuItemCard";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: string;
  isBestSeller?: boolean;
}

interface ItemGridProps {
  items: MenuItem[];
}

const ItemGrid: React.FC<ItemGridProps> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemGrid;
