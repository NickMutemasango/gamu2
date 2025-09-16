"use client";

import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { MenuItem as MenuItemType, CartItem } from '../../types';
import { foodImages } from '../../data/menuItems';

interface MenuItemProps {
  item: MenuItemType;
  onAddToCart: (item: MenuItemType) => void;
  cart: CartItem[];
  onRemoveFromCart: (itemId: number) => void;
  highContrast: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  item,
  onAddToCart,
  cart,
  onRemoveFromCart,
  highContrast
}) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  const accentColor = highContrast ? "text-yellow-300" : "text-amber-600";

  // Handle image error with proper typing
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = `https://via.placeholder.com/800/EDE9FE/8B5CF6?text=${encodeURIComponent(
      target.alt || 'Food Item'
    )}`;
  };

  const cartItem = cart.find((cartItem) => cartItem.id === item.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <article
      className={`${cardClasses} p-4 rounded-xl shadow-md hover:shadow-lg transition-all h-full flex flex-col`}
    >
      <div className="mb-4 relative aspect-square overflow-hidden rounded-lg flex-shrink-0">
        <img
          src={foodImages[item.id]}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold">{item.name}</h3>
          <span className={`text-xl font-bold ${accentColor}`}>
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="mb-4 text-gray-700 flex-grow">{item.description}</p>

        {item.allergens.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-red-600">
              Contains: {item.allergens.join(", ")}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center mt-auto">
          <button
            onClick={() => onAddToCart(item)}
            className={`${buttonClasses} px-4 py-2 rounded-lg flex items-center gap-2 text-sm md:text-base`}
            aria-label={`Add ${item.name} to cart for $${item.price.toFixed(2)}`}
          >
            <Plus size={18} />
            Add to Cart
          </button>

          {quantity > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onRemoveFromCart(item.id)}
                className="bg-red-500 text-white p-1.5 rounded-lg hover:bg-red-600 transition-colors"
                aria-label={`Remove one ${item.name} from cart`}
              >
                <Minus size={18} />
              </button>
              <span className="font-bold min-w-[20px] text-center">
                {quantity}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default MenuItem;