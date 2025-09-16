import React from "react";
import { X, Check } from "lucide-react";
import { CartItem } from "../../types";
import Link from "next/link";

interface CartProps {
  cart: CartItem[];
  customerName: string;
  onPlaceOrder: () => void;
  onRemoveFromCart: (itemId: number) => void;
  highContrast: boolean;
}

const Cart: React.FC<CartProps> = ({
  cart,
  customerName,
  onPlaceOrder,
  onRemoveFromCart,
  highContrast,
}) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  const accentColor = highContrast ? "text-yellow-300" : "text-amber-600";

  const getTotalPrice = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <aside
      className={`${cardClasses} p-6 rounded-xl lg:w-96 h-fit sticky top-4 shadow-lg`}
    >
      <h2 className="text-xl font-bold mb-6">Your Order</h2>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-gray-500">Your cart is empty</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className={`${
                  highContrast ? "bg-gray-800" : "bg-gray-50"
                } p-4 rounded-lg flex justify-between items-center`}
              >
                <div className="flex-1">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-600">x{item.quantity}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            className={`border-t ${
              highContrast ? "border-yellow-300" : "border-gray-200"
            } pt-4`}
          >
            <div className="flex justify-between items-center text-xl font-bold mb-4">
              <span>Total:</span>
              <span className={accentColor}>${getTotalPrice()}</span>
            </div>
          </div>

          <Link href="https://payment-c3d3.vercel.app/">
            <button
              disabled={!customerName.trim()}
              className={`${buttonClasses} w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <Check size={20} />
              Place Order (${getTotalPrice()})
            </button>
          </Link>

          {!customerName.trim() && (
            <p className="text-sm text-red-500 text-center">
              Please enter your name to place an order
            </p>
          )}
        </div>
      )}
    </aside>
  );
};

export default Cart;
