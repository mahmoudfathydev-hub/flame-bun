import React from "react";

interface SearchAndFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedSpiceLevel: string;
  setSelectedSpiceLevel: (level: string) => void;
  categories: string[];
  spiceLevels: string[];
}

const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedSpiceLevel,
  setSelectedSpiceLevel,
  categories,
  spiceLevels,
}) => {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <input
            type="text"
            placeholder="Search burgers..."
            className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-red-600"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div>
          <select
            className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:border-red-600"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category} className="bg-white">
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select
            className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-800 focus:outline-none focus:border-red-600"
            value={selectedSpiceLevel}
            onChange={(e) => setSelectedSpiceLevel(e.target.value)}
          >
            {spiceLevels.map((level) => (
              <option key={level} value={level} className="bg-white">
                {level} Spice
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilters;
