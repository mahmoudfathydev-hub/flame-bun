"use client";

import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import CartItems from "./CartItems";
import OrderSummary from "./OrderSummary";
import CompleteYourMeal from "./CompleteYourMeal";
import FreeDeliveryAlert from "./FreeDeliveryAlert";
import EmptyCart from "./EmptyCart";
import { RootState } from "../../redux/store";
import { CartItem } from "../../redux/cartSlice";
import {
  updateQuantity,
  removeFromCart,
  applyCoupon,
  removeCoupon,
  updateItem,
} from "../../redux/cartSlice";
import coupons from "../../data/coupons.json";

interface AddOnItem {
  id: string;
  name: string;
  price: number;
  image?: string;
}

interface CartClientProps {
  addOns: AddOnItem[];
}

export default function CartClient({ addOns }: CartClientProps) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const appliedCoupon = useSelector(
    (state: RootState) => state.cart.appliedCoupon,
  );
  const couponDiscount = useSelector(
    (state: RootState) => state.cart.couponDiscount,
  );
  const [promoCode, setPromoCode] = useState("");
  const [editingItem, setEditingItem] = useState<CartItem | null>(null);
  const [editSweetness, setEditSweetness] = useState<
    "regular" | "less-sweet" | "extra-sweet"
  >("regular");

  // Products that should have sweetness level options
  const productsWithSweetness = [
    "Blue Cheese Blaze",
    // Add other product names that should have sweetness options here
  ];

  useEffect(() => {
    if (appliedCoupon) {
      setPromoCode(appliedCoupon);
    }
  }, [appliedCoupon]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = 5.0;
  const taxes = 3.25;
  const discountAmount = subtotal * couponDiscount;
  const total = subtotal + deliveryFee + taxes - discountAmount;

  const freeDeliveryThreshold = 60.0;
  const amountForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleUpdateQuantity = (id: string, change: number) => {
    dispatch(updateQuantity({ id, change }));
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const handleEditItem = (item: CartItem) => {
    setEditingItem(item);
    // Set current sweetness level
    if (item.customizations.includes("Less Sweet")) {
      setEditSweetness("less-sweet");
    } else if (item.customizations.includes("Extra Sweet")) {
      setEditSweetness("extra-sweet");
    } else {
      setEditSweetness("regular");
    }
  };

  const handleSaveEdit = () => {
    if (editingItem) {
      const customizations = [];
      // Check if this product should have sweetness options
      const shouldShowSweetness = productsWithSweetness.includes(
        editingItem.name,
      );

      if (shouldShowSweetness && editSweetness !== "regular") {
        customizations.push(
          editSweetness === "less-sweet" ? "Less Sweet" : "Extra Sweet",
        );
      }

      dispatch(
        updateItem({
          ...editingItem,
          customizations,
        }),
      );
      setEditingItem(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  const handleApplyPromo = () => {
    const coupon = coupons.find(
      (c) => c.code.toLowerCase() === promoCode.toLowerCase(),
    );
    if (coupon) {
      dispatch(applyCoupon({ code: coupon.code, discount: coupon.discount }));
    } else {
      alert("Invalid coupon code");
    }
  };

  const handlePromoCodeChange = (code: string) => {
    setPromoCode(code);
    if (code === "") {
      dispatch(removeCoupon());
    }
  };

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CartItems
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onEditItem={handleEditItem}
          />
          <CompleteYourMeal />
        </div>

        <div className="lg:col-span-1">
          <OrderSummary
            subtotal={subtotal}
            deliveryFee={deliveryFee}
            taxes={taxes}
            total={total}
            discountAmount={discountAmount}
            discountPercentage={couponDiscount}
            promoCode={promoCode}
            onPromoCodeChange={handlePromoCodeChange}
            onApplyPromo={handleApplyPromo}
          />
          <FreeDeliveryAlert amountNeeded={amountForFreeDelivery} />
        </div>
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Edit {editingItem.name}
            </h3>

            <div className="space-y-4">
              {/* Sweetness Level - Only show for specific products */}
              {productsWithSweetness.includes(editingItem.name) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sweetness Level
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditSweetness("less-sweet")}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        editSweetness === "less-sweet"
                          ? "bg-red-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Less Sweet
                    </button>
                    <button
                      onClick={() => setEditSweetness("regular")}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        editSweetness === "regular"
                          ? "bg-red-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Regular
                    </button>
                    <button
                      onClick={() => setEditSweetness("extra-sweet")}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        editSweetness === "extra-sweet"
                          ? "bg-red-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Extra Sweet
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCancelEdit}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
