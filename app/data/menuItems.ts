import { MenuItem } from '../types';

export const initialMenuItems: { [key: string]: MenuItem[] } = {
  appetizers: [
    {
      id: 1,
      name: "Crispy Wings",
      price: 12.99,
      description: "Spicy buffalo wings with ranch dip",
      allergens: ["dairy"],
      category: "appetizers"
    },
    {
      id: 2,
      name: "Mozzarella Sticks",
      price: 8.99,
      description: "Golden fried cheese sticks with marinara",
      allergens: ["dairy", "gluten"],
      category: "appetizers"
    },
    {
      id: 3,
      name: "Bruschetta",
      price: 9.99,
      description: "Toasted bread topped with tomatoes, garlic, and basil",
      allergens: ["gluten"],
      category: "appetizers"
    },
  ],
  mains: [
    {
      id: 4,
      name: "Classic Burger",
      price: 15.99,
      description: "Beef patty with lettuce, tomato, onion, and special sauce",
      allergens: ["gluten", "dairy"],
      category: "mains"
    },
    {
      id: 5,
      name: "Grilled Salmon",
      price: 22.99,
      description: "Fresh salmon with lemon butter sauce and seasonal vegetables",
      allergens: ["fish"],
      category: "mains"
    },
    {
      id: 6,
      name: "Pasta Carbonara",
      price: 16.99,
      description: "Spaghetti with creamy egg sauce, pancetta, and parmesan",
      allergens: ["gluten", "dairy", "eggs"],
      category: "mains"
    },
  ],
  desserts: [
    {
      id: 7,
      name: "Chocolate Lava Cake",
      price: 8.99,
      description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
      allergens: ["dairy", "gluten", "eggs"],
      category: "desserts"
    },
    {
      id: 8,
      name: "Tiramisu",
      price: 7.99,
      description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream",
      allergens: ["dairy", "gluten", "eggs"],
      category: "desserts"
    },
  ],
  drinks: [
    {
      id: 9,
      name: "Fresh Lemonade",
      price: 3.99,
      description: "Homemade lemonade with mint",
      allergens: [],
      category: "drinks"
    },
    {
      id: 10,
      name: "Iced Tea",
      price: 2.99,
      description: "Fresh brewed iced tea with lemon",
      allergens: [],
      category: "drinks"
    },
  ]
};

export const foodImages: { [key: number]: string } = {
  1: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  2: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  3: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  4: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  5: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  6: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  7: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  8: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  9: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  10: "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
};