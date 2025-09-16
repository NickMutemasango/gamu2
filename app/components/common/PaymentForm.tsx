"use client";

import React, { useState } from 'react';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { Order, PaymentDetails } from '../../types';

interface PaymentFormProps {
  order: Order;
  customerName: string;
  onProcessPayment: (paymentDetails: PaymentDetails) => void;
  onBack: () => void;
  highContrast: boolean;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
  order,
  customerName,
  onProcessPayment,
  onBack,
  highContrast
}) => {
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: ""
  });

  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProcessPayment(paymentDetails);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${cardClasses} p-6 md:p-8 max-w-2xl mx-auto rounded-xl shadow-lg`}>
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className={`${buttonClasses} p-2 rounded-lg`}
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl md:text-3xl font-bold">Payment Details</h1>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className={`p-4 rounded-lg ${highContrast ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <p className="text-lg">Customer: {customerName}</p>
            <p className="text-lg">Total: ${order.total}</p>
            <div className="mt-2">
              <p className="text-sm font-medium">Items:</p>
              <ul className="text-sm list-disc list-inside">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} (x{item.quantity})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Cardholder Name</label>
            <input
              type="text"
              value={paymentDetails.name}
              onChange={(e) => setPaymentDetails({ ...paymentDetails, name: e.target.value })}
              className={`w-full p-3 rounded-lg border ${
                highContrast
                  ? "bg-gray-800 border-yellow-300 text-yellow-300"
                  : "bg-white border-gray-300"
              } focus:ring-2 focus:ring-amber-500`}
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Card Number</label>
            <input
              type="text"
              value={paymentDetails.cardNumber}
              onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
              className={`w-full p-3 rounded-lg border ${
                highContrast
                  ? "bg-gray-800 border-yellow-300 text-yellow-300"
                  : "bg-white border-gray-300"
              } focus:ring-2 focus:ring-amber-500`}
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Expiry Date</label>
              <input
                type="text"
                value={paymentDetails.expiryDate}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, expiryDate: e.target.value })}
                className={`w-full p-3 rounded-lg border ${
                  highContrast
                    ? "bg-gray-800 border-yellow-300 text-yellow-300"
                    : "bg-white border-gray-300"
                } focus:ring-2 focus:ring-amber-500`}
                placeholder="MM/YY"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">CVV</label>
              <input
                type="text"
                value={paymentDetails.cvv}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })}
                className={`w-full p-3 rounded-lg border ${
                  highContrast
                    ? "bg-gray-800 border-yellow-300 text-yellow-300"
                    : "bg-white border-gray-300"
                } focus:ring-2 focus:ring-amber-500`}
                placeholder="123"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className={`${buttonClasses} w-full py-3 rounded-lg text-lg font-semibold flex items-center justify-center gap-2 mt-6`}
          >
            <CreditCard size={20} />
            Pay ${order.total}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;