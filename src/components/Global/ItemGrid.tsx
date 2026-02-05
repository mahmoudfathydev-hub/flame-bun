import React from "react";
import { useSelector, useDispatch } from "react-redux";
import MenuItemCard from "../Global/MenuItemCard";
import ProductInfoModal from "../Global/ProductInfoModal";
import { selectProductModal, closeProductModal } from "@/redux/menuSlice";

interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel?: string;
  isBestSeller?: boolean;
  ingredients?: string[];
  nutrition?: Nutrition;
  allergens?: string[];
  dietary?: string[];
  prepTime?: string;
  servingSize?: string;
  customizations?: string[];
}

interface ItemGridProps {
  items: MenuItem[];
}

const ItemGrid: React.FC<ItemGridProps> = ({ items }) => {
  const dispatch = useDispatch();
  const productModal = useSelector(selectProductModal);

  const handleCloseModal = () => {
    dispatch(closeProductModal());
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>

      <ProductInfoModal
        item={productModal.selectedProduct}
        isOpen={productModal.isOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default ItemGrid;
