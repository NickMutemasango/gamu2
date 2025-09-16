import React from 'react';
import { X, Check } from 'lucide-react';

interface OrderConfirmationProps {
  type: string;
  message: string;
  onClose: () => void;
  highContrast: boolean;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  type,
  message,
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
      <div className={`${cardClasses} p-6 max-w-md rounded-xl`}>
        <div
          className={`w-16 h-16 ${
            type === "error" ? "bg-red-100" : "bg-green-100"
          } rounded-full flex items-center justify-center mx-auto mb-4`}
        >
          {type === "error" ? (
            <X className="text-red-600" size={32} />
          ) : (
            <Check className="text-green-600" size={32} />
          )}
        </div>
        <h2 className="text-xl font-bold mb-2 text-center">
          {type === "error" ? "Error" : "Success"}
        </h2>
        <p className="text-center mb-6">{message}</p>
        <button
          onClick={onClose}
          className={`${buttonClasses} w-full py-2 rounded-lg`}
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;