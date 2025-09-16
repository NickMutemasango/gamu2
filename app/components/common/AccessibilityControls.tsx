import React from 'react';
import { Eye, Mic, Volume2, ChevronDown } from 'lucide-react';

interface AccessibilityControlsProps {
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  fontSize: string;
  setFontSize: (value: string) => void;
  screenReader: boolean;
  setScreenReader: (value: boolean) => void;
  isListening: boolean;
  startVoiceOrder: () => void;
  stopVoiceOrder: () => void;
  customerName: string;
  setCustomerName: (value: string) => void;
}

const AccessibilityControls: React.FC<AccessibilityControlsProps> = ({
  highContrast,
  setHighContrast,
  fontSize,
  setFontSize,
  screenReader,
  setScreenReader,
  isListening,
  startVoiceOrder,
  stopVoiceOrder,
  customerName,
  setCustomerName
}) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  const fontSizeClasses = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
    xlarge: "text-xl",
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className={`${cardClasses} p-6 mx-4 mb-4 rounded-xl shadow-md ${fontSizeClasses[fontSize as keyof typeof fontSizeClasses]}`}>
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`${buttonClasses} px-3 py-2 rounded-lg flex items-center gap-2`}
          >
            <Eye size={16} />
            {highContrast ? "High Contrast ON" : "High Contrast OFF"}
          </button>

          <select
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            className={`px-3 py-2 rounded-lg border ${
              highContrast
                ? "bg-gray-800 text-yellow-300 border-yellow-300"
                : "bg-white border-gray-300"
            } focus:ring-2 focus:ring-amber-500`}
          >
            <option value="small">Small Text</option>
            <option value="medium">Medium Text</option>
            <option value="large">Large Text</option>
            <option value="xlarge">Extra Large Text</option>
          </select>

          <button
            onClick={isListening ? stopVoiceOrder : startVoiceOrder}
            className={`${
              isListening ? "bg-red-500 hover:bg-red-600" : buttonClasses
            } px-3 py-2 rounded-lg flex items-center gap-2`}
          >
            <Mic size={16} />
            {isListening ? "Stop Voice" : "Voice Order"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setScreenReader(!screenReader);
              speak(
                screenReader
                  ? "Screen reader disabled"
                  : "Screen reader enabled"
              );
            }}
            className={`${buttonClasses} px-3 py-2 rounded-lg flex items-center gap-2`}
          >
            <Volume2 size={16} />
            Audio: {screenReader ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium mb-1">
          Your Name
        </label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => {
            const value = e.target.value;
            if (/^[A-Za-z\s]*$/.test(value)) {
              setCustomerName(value);
            }
          }}
          placeholder="Enter your name"
          className={`w-full p-2 rounded-lg border ${
            highContrast
              ? "bg-gray-800 text-yellow-300 border-yellow-300"
              : "bg-white border-gray-300"
          } focus:ring-2 focus:ring-amber-500`}
        />
      </div>
    </div>
  );
};

export default AccessibilityControls;