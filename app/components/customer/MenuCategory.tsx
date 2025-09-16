// import React from 'react';
// import { Plus, Minus } from 'lucide-react';
// import { MenuItem, CartItem } from '../../types';
// import { foodImages } from '../../data/menuItems';

// interface MenuCategoryProps {
//   category: string;
//   items: MenuItem[];
//   onAddToCart: (item: MenuItem) => void;
//   cart: CartItem[];
//   onRemoveFromCart: (itemId: number) => void;
//   highContrast: boolean;
// }

// const MenuCategory: React.FC<MenuCategoryProps> = ({
//   category,
//   items,
//   onAddToCart,
//   cart,
//   onRemoveFromCart,
//   highContrast
// }) => {
//   const cardClasses = highContrast
//     ? "bg-gray-900 border-yellow-300 border-2"
//     : "bg-white border border-gray-200 shadow-sm";

//   const buttonClasses = highContrast
//     ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
//     : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

//   const accentColor = highContrast ? "text-yellow-300" : "text-amber-600";

//   // Handle image error with proper typing
//   const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
//     const target = e.target as HTMLImageElement;
//     target.src = `https://via.placeholder.com/800/EDE9FE/8B5CF6?text=${encodeURIComponent(
//       target.alt || 'Food Item'
//     )}`;
//   };

//   return (
//     <div>
//       <h2 className="text-2xl font-bold mb-4 capitalize">
//         {category.replace("_", " ")} Menu
//       </h2>
//       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//         {items.map((item) => (
//           <article
//             key={item.id}
//             className={`${cardClasses} p-4 rounded-xl shadow-md hover:shadow-lg transition-all`}
//           >
//             <div className="mb-4 relative aspect-square overflow-hidden rounded-lg">
//               <img
//                 src={foodImages[item.id]}
//                 alt={item.name}
//                 className="w-full h-full object-cover"
//                 onError={handleImageError}
//               />
//             </div>

//             <div className="flex justify-between items-start mb-3">
//               <h3 className="text-xl font-bold">{item.name}</h3>
//               <span className={`text-xl font-bold ${accentColor}`}>
//                 ${item.price}
//               </span>
//             </div>

//             <p className="mb-4 text-gray-700">{item.description}</p>

//             {item.allergens.length > 0 && (
//               <div className="mb-4">
//                 <p className="text-sm font-medium text-red-600">
//                   Contains: {item.allergens.join(", ")}
//                 </p>
//               </div>
//             )}

//             <div className="flex justify-between items-center">
//               <button
//                 onClick={() => onAddToCart(item)}
//                 className={`${buttonClasses} px-4 py-2 rounded-lg flex items-center gap-2`}
//               >
//                 <Plus size={18} />
//                 Add to Cart
//               </button>

//               {cart.find((cartItem) => cartItem.id === item.id) && (
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => onRemoveFromCart(item.id)}
//                     className="bg-red-500 text-white p-1.5 rounded-lg hover:bg-red-600"
//                   >
//                     <Minus size={18} />
//                   </button>
//                   <span className="font-bold">
//                     {cart.find((cartItem) => cartItem.id === item.id)
//                       ?.quantity || 0}
//                   </span>
//                 </div>
//               )}
//             </div>
//           </article>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MenuCategory;



"use client";

import React from 'react';
import { MenuItem as MenuItemType, CartItem } from '../../types';
import MenuItem from './MenuItem';

interface MenuCategoryProps {
  category: string;
  items: MenuItemType[];
  onAddToCart: (item: MenuItemType) => void;
  cart: CartItem[];
  onRemoveFromCart: (itemId: number) => void;
  highContrast: boolean;
}

const MenuCategory: React.FC<MenuCategoryProps> = ({
  category,
  items,
  onAddToCart,
  cart,
  onRemoveFromCart,
  highContrast
}) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {category.replace("_", " ")} Menu
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
            cart={cart}
            onRemoveFromCart={onRemoveFromCart}
            highContrast={highContrast}
          />
        ))}
      </div>
    </div>
  );
};

export default MenuCategory;