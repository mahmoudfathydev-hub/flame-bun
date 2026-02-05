"use client";

import React from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { selectCurrentItems } from "@/redux/menuSlice";

const MenuNavigation: React.FC = () => {
  const menuState = useSelector((state: { menu: any }) => state.menu);

  const getItemsCount = (category: string) => {
    const items = menuState.items[category as keyof typeof menuState.items];
    return items ? items.length : 0;
  };

  const menuItems = [
    { name: "Burgers", href: "/menu/burgers", count: getItemsCount("burgers") },
    { name: "Sides", href: "/menu/sides", count: getItemsCount("sides") },
    { name: "Drinks", href: "/menu/drinks", count: getItemsCount("drinks") },
    {
      name: "Desserts",
      href: "/menu/desserts",
      count: getItemsCount("desserts"),
    },
  ];

  return (
    <div className="bg-gray-50 rounded-xl p-6 mb-8">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Browse Menu</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow border border-gray-200 hover:border-red-300 group"
          >
            <div className="text-2xl mb-2">
              {item.name === "Burgers" && "🍔"}
              {item.name === "Sides" && "🍟"}
              {item.name === "Drinks" && "🥤"}
              {item.name === "Desserts" && "🍰"}
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
              {item.name}
            </h3>
            <p className="text-sm text-gray-500">{item.count} items</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MenuNavigation;
