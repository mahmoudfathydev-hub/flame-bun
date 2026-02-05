import CartClient from "../../components/Sections/CartClient";
import Link from "next/link";

const addOns = [
  { id: "a1", name: "Extra Dip", price: 0.99, image: "/images/dip.png" },
  {
    id: "a2",
    name: "Onion Rings",
    price: 4.5,
    image: "/images/onionrings.png",
  },
  { id: "a3", name: "Mineral Water", price: 2.0, image: "/images/water.png" },
  { id: "a4", name: "Side Salad", price: 3.5, image: "/images/salad.png" },
];

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
            <p className="text-gray-600 mt-1">Review items before checkout</p>
          </div>
          <Link
            href="/menu"
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Continue Shopping
          </Link>
        </div>

        <CartClient addOns={addOns} />
      </div>
    </div>
  );
}
