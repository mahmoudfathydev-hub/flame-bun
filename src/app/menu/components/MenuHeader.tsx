import React from "react";

interface MenuHeaderProps {
  totalBurgers: number;
  title?: string;
}

const MenuHeader: React.FC<MenuHeaderProps> = ({ totalBurgers, title }) => {
  return (
    <div className="text-center mb-12">
      <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-red-400">
        {title || "Flame Burger Menu"}
      </h1>
      <p className="text-xl md:text-2xl text-gray-600 font-light">
        {totalBurgers}{" "}
        {title ? "Delicious Options" : "Fiery Creations to Ignite Your Senses"}
      </p>
    </div>
  );
};

export default MenuHeader;
