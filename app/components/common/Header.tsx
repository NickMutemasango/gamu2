import React from 'react';
import { ShoppingCart, Settings } from 'lucide-react';
import { CartItem } from '../../types';

interface HeaderProps {
  cart: CartItem[];
  onAdminClick: () => void;
  highContrast: boolean;
}

const Header: React.FC<HeaderProps> = ({ cart, onAdminClick, highContrast }) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  return (
    <header className={`${cardClasses} p-6 mx-4 mt-4 rounded-xl shadow-lg`}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            <span className={highContrast ? "text-yellow-300" : "text-amber-600"}>Mouth</span> Watering
          </h1>
          <p className="text-lg">Delicious food, delivered fast</p>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={onAdminClick}
            className={`${buttonClasses} px-4 py-2 rounded-lg flex items-center gap-2`}
          >
            <Settings size={20} />
            Admin
          </button>
          <div className="relative">
            <button
              className={`${buttonClasses} px-6 py-3 rounded-lg flex items-center gap-2 text-lg font-semibold`}
              aria-label={`Shopping cart with ${cart.length} items`}
            >
              <ShoppingCart size={24} />
              Cart ({cart.length})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;