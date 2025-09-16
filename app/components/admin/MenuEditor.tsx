"use client";

import React, { useState } from 'react';
import { MenuItem } from '../../types';

interface MenuEditorProps {
  menuItems: { [key: string]: MenuItem[] };
  onUpdateMenu: (category: string, items: MenuItem[]) => void;
  highContrast: boolean;
}

const MenuEditor: React.FC<MenuEditorProps> = ({ menuItems, onUpdateMenu, highContrast }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(Object.keys(menuItems)[0]);

  const handleItemChange = (index: number, field: keyof MenuItem, value: string | number) => {
    const updatedItems = [...menuItems[selectedCategory]];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    onUpdateMenu(selectedCategory, updatedItems);
  };

  const addNewItem = () => {
    const newItem: MenuItem = {
      id: Date.now(),
      name: 'New Item',
      price: 0,
      description: '',
      allergens: [],
      category: selectedCategory
    };
    onUpdateMenu(selectedCategory, [...menuItems[selectedCategory], newItem]);
  };

  return (
    <div className={`p-6 ${highContrast ? 'bg-black text-yellow-300' : 'bg-white'} rounded-lg`}>
      <h2 className="text-2xl font-bold mb-4">Menu Editor</h2>
      
      <select 
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className={`mb-4 p-2 border rounded ${
          highContrast ? 'bg-gray-800 border-yellow-300 text-yellow-300' : 'bg-white border-gray-300'
        }`}
      >
        {Object.keys(menuItems).map(category => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>

      <button onClick={addNewItem} className="bg-green-500 text-white px-4 py-2 rounded mb-4">
        Add New Item
      </button>

      <div className="space-y-4">
        {menuItems[selectedCategory].map((item, index) => (
          <div key={item.id} className={`p-4 border rounded ${
            highContrast ? 'bg-gray-800 border-yellow-300' : 'bg-gray-50 border-gray-200'
          }`}>
            <input
              type="text"
              value={item.name}
              onChange={(e) => handleItemChange(index, 'name', e.target.value)}
              className={`w-full p-2 mb-2 border rounded ${
                highContrast ? 'bg-gray-700 border-yellow-300 text-yellow-300' : 'bg-white border-gray-300'
              }`}
            />
            <input
              type="number"
              value={item.price}
              onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))}
              className={`w-full p-2 mb-2 border rounded ${
                highContrast ? 'bg-gray-700 border-yellow-300 text-yellow-300' : 'bg-white border-gray-300'
              }`}
            />
            <textarea
              value={item.description}
              onChange={(e) => handleItemChange(index, 'description', e.target.value)}
              className={`w-full p-2 mb-2 border rounded ${
                highContrast ? 'bg-gray-700 border-yellow-300 text-yellow-300' : 'bg-white border-gray-300'
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuEditor;