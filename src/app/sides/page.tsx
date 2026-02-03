"use client";

import React, { useState, useMemo } from "react";
import MenuHeader from "../menu/components/MenuHeader";
import SearchBar from "@/components/Global/SearchBar";
import ItemGrid from "@/components/Global/ItemGrid";
import Pagination from "@/components/Global/Pagination";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const sidesData: MenuItem[] = [
  { id: 101, name: "French Fries", description: "Crispy golden fries with sea salt", price: 3.99, image: "/images/fries.jpg", category: "Sides" },
  { id: 102, name: "Onion Rings", description: "Breaded and fried onion rings", price: 4.99, image: "/images/onionrings.jpg", category: "Sides" },
  { id: 103, name: "Mozzarella Sticks", description: "Breaded mozzarella with marinara", price: 5.99, image: "/images/mozzarella.jpg", category: "Sides" },
  { id: 104, name: "Chicken Wings", description: "Crispy chicken wings with your choice of sauce", price: 8.99, image: "/images/wings.jpg", category: "Sides" },
  { id: 105, name: "Loaded Fries", description: "Fries topped with cheese, bacon, and sour cream", price: 6.99, image: "/images/loadedfries.jpg", category: "Sides" },
  { id: 106, name: "Garlic Bread", description: "Toasted garlic bread with herbs", price: 4.49, image: "/images/garlicbread.jpg", category: "Sides" },
  { id: 107, name: "Coleslaw", description: "Creamy coleslaw with fresh cabbage", price: 3.49, image: "/images/coleslaw.jpg", category: "Sides" },
  { id: 108, name: "Potato Wedges", description: "Seasoned potato wedges with dipping sauce", price: 4.99, image: "/images/wedges.jpg", category: "Sides" },
];

export default function SidesPage() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const filteredItems = useMemo(() => {
    return sidesData.filter((item: MenuItem) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
  }, [searchTerm]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="min-h-screen bg-white max-w-310 mx-auto">
      <div className="relative z-10 container mx-auto px-4 py-8">
        <MenuHeader totalBurgers={sidesData.length} title="Sides" />

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          placeholder="Search sides..."
        />

        <div className="text-gray-800 mb-6">
          <p className="text-lg">
            Showing{" "}
            <span className="font-bold text-red-600">
              {currentItems.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-red-600">
              {filteredItems.length}
            </span>{" "}
            sides
          </p>
        </div>

        <ItemGrid items={currentItems} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}
