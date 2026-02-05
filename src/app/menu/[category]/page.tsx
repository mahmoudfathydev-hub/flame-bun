"use client";

import React, { useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentCategory } from "@/redux/menuSlice";
import MenuHeader from "../../menu/components/MenuHeader";
import MenuNavigation from "@/components/Global/MenuNavigation";
import SearchAndFilters from "../../menu/components/SearchAndFilters";
import ItemGrid from "@/components/Global/ItemGrid";
import SearchBar from "@/components/Global/SearchBar";
import Pagination from "@/components/Global/Pagination";
import {
  selectCurrentItems,
  selectFilteredItems,
  selectPaginatedItems,
  setSearchTerm,
  setSelectedCategory,
  setSelectedSpiceLevel,
  setCurrentPage,
  addToCart,
  toggleFavorite,
} from "@/redux/menuSlice";

interface MenuCategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

const MenuCategoryPage: React.FC<MenuCategoryPageProps> = ({ params }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const resolvedParams = use(params);

  const {
    searchTerm,
    selectedCategory,
    selectedSpiceLevel,
    currentPage,
    currentCategory,
  } = useSelector((state: any) => state.menu);

  const menuState = useSelector((state: { menu: any }) => state.menu);
  const currentItems = selectCurrentItems({ menu: menuState });
  const {
    items: paginatedItems,
    totalPages,
    totalItems,
  } = selectPaginatedItems({ menu: menuState });

  useEffect(() => {
    const validCategories = ["burgers", "sides", "drinks", "desserts"];
    if (validCategories.includes(resolvedParams.category)) {
      dispatch(setCurrentCategory(resolvedParams.category));
    } else {
      router.push("/menu/burgers");
    }
  }, [resolvedParams.category, dispatch, router]);

  const getCategoryTitle = (category: string) => {
    const titles: { [key: string]: string } = {
      burgers: "Burgers",
      sides: "Sides",
      drinks: "Drinks",
      desserts: "Desserts",
    };
    return titles[category] || "Menu";
  };

  const isBurgers = currentCategory === "burgers";

  return (
    <div className="min-h-screen bg-white max-w-310 mx-auto">
      <div className="relative z-10 container mx-auto px-4 py-8">
        <MenuHeader
          totalBurgers={currentItems.length}
          title={getCategoryTitle(currentCategory)}
        />

        <MenuNavigation />

        {isBurgers ? (
          <SearchAndFilters
            searchTerm={searchTerm}
            setSearchTerm={(term) => dispatch(setSearchTerm(term))}
            selectedCategory={selectedCategory}
            setSelectedCategory={(category) =>
              dispatch(setSelectedCategory(category))
            }
            selectedSpiceLevel={selectedSpiceLevel}
            setSelectedSpiceLevel={(level) =>
              dispatch(setSelectedSpiceLevel(level))
            }
            categories={[
              "All",
              "Classic",
              "Spicy",
              "BBQ",
              "Gourmet",
              "Challenge",
            ]}
            spiceLevels={["All", "Mild", "Medium", "Hot", "Extreme"]}
          />
        ) : (
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={(term) => dispatch(setSearchTerm(term))}
            placeholder={`Search ${currentCategory}...`}
          />
        )}

        <div className="text-gray-800 mb-6">
          <p className="text-lg">
            Showing{" "}
            <span className="font-bold text-red-600">
              {paginatedItems.length}
            </span>{" "}
            of <span className="font-bold text-red-600">{totalItems}</span>{" "}
            {currentCategory}
          </p>
        </div>

        <ItemGrid items={paginatedItems} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={(page) => dispatch(setCurrentPage(page))}
        />
      </div>
    </div>
  );
};

export default MenuCategoryPage;
