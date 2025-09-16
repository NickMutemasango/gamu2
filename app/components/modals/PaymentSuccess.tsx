import React from 'react';
import { Check } from 'lucide-react';
import { Order } from '../../types';

interface PaymentSuccessProps {
  order: Order | null;
  customerName: string;
  onClose: () => void;
  highContrast: boolean;
}

const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  order,
  customerName,
  onClose,
  highContrast
}) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${cardClasses} p-8 max-w-md rounded-xl text-center animate-bounce-in`}>
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="text-green-600" size={40} />
        </div>
        <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
        <p className="text-lg mb-6">
          Thank you for your order, {customerName}!
        </p>
        <p className="mb-4">
          Your food will be delivered in approximately 30 minutes.
        </p>
        <p className="text-sm text-gray-500 mb-6">
          Order #: {order?.id}
        </p>
        <button
          onClick={onClose}
          className={`${buttonClasses} w-full py-2 rounded-lg`}
        >
          Return to Menu
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;