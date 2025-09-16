"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { MenuItem, CartItem, Order, AdminCredentials, PaymentDetails } from './types';
import Header from './components/common/Header';
import AccessibilityControls from './components/common/AccessibilityControls';
import Cart from './components/common/Cart';
import MenuCategory from './components/customer/MenuCategory';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import MenuEditor from './components/admin/MenuEditor';
import OrderConfirmation from './components/modals/OrderConfirmation';
import PaymentSuccess from './components/modals/PaymentSuccess';
import PaymentForm from './components/common/PaymentForm';
import { initialMenuItems } from './data/menuItems';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'customer' | 'admin' | 'login'>('customer');
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuItems, setMenuItems] = useState<{ [key: string]: MenuItem[] }>(initialMenuItems);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState('medium');
  const [screenReader, setScreenReader] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('appetizers');
  const [orders, setOrders] = useState<Order[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState<{
    show: boolean;
    type: string;
    message: string;
  }>({ show: false, type: '', message: '' });

  // Cart functions
  const getTotalPrice = useCallback(() => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  }, [cart]);

  // First, define the speak function locally so it can be used before the hook
  const localSpeak = useCallback((text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  }, []);

  // Order functions - defined with useCallback
  const placeOrder = useCallback(() => {
    if (!customerName.trim()) {
      setShowOrderConfirmation({
        show: true,
        type: "error",
        message: "Please enter your name to place an order"
      });

      // Use localSpeak instead of speak from hook
      localSpeak("Please tell me your name first.");
      return;
    }

    if (cart.length === 0) {
      setShowOrderConfirmation({
        show: true,
        type: "error",
        message: "Your cart is empty. Please add items before placing an order"
      });

      localSpeak("Your cart is empty. Please tell me what you'd like to order.");
      return;
    }

    const newOrder: Order = {
      id: Date.now(),
      customerName,
      items: [...cart],
      total: getTotalPrice(),
      status: "pending_payment",
      timestamp: new Date().toLocaleString(),
    };

    setOrders([...orders, newOrder]);
    setCurrentOrder(newOrder);
    setShowPayment(true);
  }, [customerName, cart, orders, getTotalPrice, localSpeak]);

  const processPayment = useCallback((paymentDetails: PaymentDetails) => {
    if (
      !paymentDetails.cardNumber ||
      !paymentDetails.expiryDate ||
      !paymentDetails.cvv ||
      !paymentDetails.name
    ) {
      setShowOrderConfirmation({
        show: true,
        type: "error",
        message: "Please fill in all payment details"
      });
      return;
    }

    // Update order status
    setOrders(
      orders.map((order) =>
        order.id === currentOrder?.id
          ? { ...order, status: "payment_successful" }
          : order
      )
    );

    // Show payment success
    setShowPaymentSuccess(true);

    // Reset form after delay
    setTimeout(() => {
      setCart([]);
      setShowPayment(false);
      setCurrentOrder(null);
      setCustomerName('');
    }, 3000);

    if (screenReader) {
      localSpeak("Payment successful! Order confirmed.");
    }
  }, [orders, currentOrder, screenReader, localSpeak]);

  const addToCart = useCallback((item: MenuItem) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }

    if (screenReader) {
      localSpeak(`Added ${item.name} to cart`);
    }
  }, [cart, screenReader, localSpeak]);

  const removeFromCart = useCallback((itemId: number) => {
    const item = cart.find((cartItem) => cartItem.id === itemId);
    if (item && item.quantity > 1) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        )
      );
    } else {
      setCart(cart.filter((cartItem) => cartItem.id !== itemId));
    }
  }, [cart]);

  // Now initialize the speech recognition hook
  const {
    isListening,
    voiceInstructions,
    voiceTranscript,
    startVoiceOrder,
    stopVoiceOrder,
    speak
  } = useSpeechRecognition(customerName, cart, menuItems, setCart, setCustomerName, placeOrder);

  // Create a wrapper function that uses the hook's speak function when available
  const finalSpeak = useCallback((text: string) => {
    if (speak) {
      speak(text);
    } else {
      localSpeak(text);
    }
  }, [speak, localSpeak]);

  // Update the placeOrder function to use the hook's speak when voice order is active
  useEffect(() => {
    // This effect will re-run when isListening changes, but we can't modify placeOrder directly
    // So we'll handle the voice-specific logic separately if needed
  }, [isListening]);

  const updateOrderStatus = (orderId: number, newStatus: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // Admin functions
 const handleAdminLogin = (credentials: AdminCredentials): boolean => {
  const validCredentials = [
    { username: 'admin', password: 'admin123' },
    { username: 'manager', password: 'manager123' },
    { username: 'staff', password: 'staff123' }
  ];

  const isValid = validCredentials.some(
    cred => cred.username === credentials.username && cred.password === credentials.password
  );

  if (isValid) {
    setIsAdmin(true);
    setCurrentView('admin');
    return true;
  }
  return false;
};

  const handleUpdateMenu = (category: string, items: MenuItem[]) => {
    setMenuItems(prev => ({ ...prev, [category]: items }));
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentView('customer');
  };

  // Voice order instructions display
  useEffect(() => {
    if (isListening && voiceInstructions) {
      // Optional: Add visual indicator for voice mode
    }
  }, [isListening, voiceInstructions]);

  return (
    <div className={`min-h-screen ${highContrast ? 'bg-black text-yellow-300' : 'bg-gray-50'} transition-all duration-300`}>
      {currentView === 'login' && (
        <AdminLogin 
          onLogin={handleAdminLogin} 
          onBack={() => setCurrentView('customer')}
          highContrast={highContrast}
        />
      )}
      
      {currentView === 'admin' && isAdmin && (
        <div className="p-6">
          <div className="flex gap-2 mb-4">
            <button onClick={() => setCurrentView('customer')} className="bg-gray-500 text-white px-4 py-2 rounded">
              Back to Customer View
            </button>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">
              Logout
            </button>
          </div>
          <AdminDashboard orders={orders} highContrast={highContrast} />
          <MenuEditor 
            menuItems={menuItems} 
            onUpdateMenu={handleUpdateMenu}
            highContrast={highContrast}
          />
        </div>
      )}

      {currentView === 'customer' && (
        <>
          <Header 
            cart={cart} 
            onAdminClick={() => setCurrentView('login')}
            highContrast={highContrast}
          />
          
          <AccessibilityControls
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            fontSize={fontSize}
            setFontSize={setFontSize}
            screenReader={screenReader}
            setScreenReader={setScreenReader}
            isListening={isListening}
            startVoiceOrder={startVoiceOrder}
            stopVoiceOrder={stopVoiceOrder}
            customerName={customerName}
            setCustomerName={setCustomerName}
          />

          {/* Voice Order Instructions */}
          {isListening && (
            <div className={`mx-4 mb-4 p-4 rounded-xl ${
              highContrast 
                ? 'bg-yellow-300 text-black border-2 border-yellow-300' 
                : 'bg-amber-100 border border-amber-200'
            } shadow-md animate-pulse`}>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${highContrast ? 'bg-red-500' : 'bg-red-400'} animate-pulse`} />
                <p className="font-medium">{voiceInstructions}</p>
              </div>
              {voiceTranscript && (
                <p className="mt-2 text-sm italic">
                  You said: "{voiceTranscript}"
                </p>
              )}
            </div>
          )}

          {/* Category Selector */}
          <div className="mx-4 mb-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`w-full p-3 rounded-lg border ${
                highContrast
                  ? "bg-gray-800 text-yellow-300 border-yellow-300"
                  : "bg-white border-gray-300"
              } focus:ring-2 focus:ring-amber-500`}
            >
              {Object.keys(menuItems).map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 px-4 pb-20 lg:pb-4">
            <div className="flex-1">
              <MenuCategory
                category={selectedCategory}
                items={menuItems[selectedCategory]}
                onAddToCart={addToCart}
                cart={cart}
                onRemoveFromCart={removeFromCart}
                highContrast={highContrast}
              />
            </div>
            
            <Cart
              cart={cart}
              customerName={customerName}
              onPlaceOrder={placeOrder}
              onRemoveFromCart={removeFromCart}
              highContrast={highContrast}
            />
          </div>
        </>
      )}

      {showPayment && currentOrder && (
        <PaymentForm
          order={currentOrder}
          customerName={customerName}
          onProcessPayment={processPayment}
          onBack={() => setShowPayment(false)}
          highContrast={highContrast}
        />
      )}

      {showPaymentSuccess && (
        <PaymentSuccess
          order={currentOrder}
          customerName={customerName}
          onClose={() => {
            setShowPaymentSuccess(false);
            setCart([]);
            setCustomerName('');
          }}
          highContrast={highContrast}
        />
      )}

      {showOrderConfirmation.show && (
        <OrderConfirmation
          type={showOrderConfirmation.type}
          message={showOrderConfirmation.message}
          onClose={() => setShowOrderConfirmation({ show: false, type: '', message: '' })}
          highContrast={highContrast}
        />
      )}
    </div>
  );
};

export default App;