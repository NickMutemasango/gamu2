"use client";

import React from 'react';
import { Mic, Volume2, X } from 'lucide-react';

interface VoiceOrderProps {
  isListening: boolean;
  voiceInstructions: string;
  voiceTranscript: string;
  onStartVoiceOrder: () => void;
  onStopVoiceOrder: () => void;
  highContrast: boolean;
}

const VoiceOrder: React.FC<VoiceOrderProps> = ({
  isListening,
  voiceInstructions,
  voiceTranscript,
  onStartVoiceOrder,
  onStopVoiceOrder,
  highContrast
}) => {
  const cardClasses = highContrast
    ? "bg-gray-900 border-yellow-300 border-2"
    : "bg-white border border-gray-200 shadow-sm";

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  const accentColor = highContrast ? "text-yellow-300" : "text-amber-600";

  if (!isListening && !voiceTranscript) {
    return (
      <div className={`${cardClasses} p-4 rounded-xl mb-4`}>
        <button
          onClick={onStartVoiceOrder}
          className={`${buttonClasses} w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2`}
          aria-label="Start voice order"
        >
          <Mic size={20} />
          Start Voice Order
        </button>
        <p className={`text-sm mt-2 text-center ${highContrast ? 'text-yellow-200' : 'text-gray-600'}`}>
          Say "I would like one burger and two lemonades"
        </p>
      </div>
    );
  }

  return (
    <div className={`${cardClasses} p-4 rounded-xl mb-4 animate-pulse`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`} />
          <Mic className={accentColor} size={20} />
          <span className="font-medium">
            {isListening ? 'Listening...' : 'Voice Order'}
          </span>
        </div>
        <button
          onClick={onStopVoiceOrder}
          className={`p-1 rounded-full ${
            highContrast 
              ? 'text-yellow-300 hover:bg-yellow-300 hover:text-black' 
              : 'text-gray-500 hover:bg-gray-200'
          } transition-colors`}
          aria-label="Stop voice order"
        >
          <X size={18} />
        </button>
      </div>

      {voiceInstructions && (
        <div className="mb-3">
          <p className="font-medium flex items-center gap-2">
            <Volume2 size={16} className={accentColor} />
            {voiceInstructions}
          </p>
        </div>
      )}

      {voiceTranscript && (
        <div className={`p-3 rounded-lg ${
          highContrast ? 'bg-gray-800 border-yellow-300' : 'bg-gray-100 border-gray-300'
        } border`}>
          <p className="text-sm font-medium mb-1">You said:</p>
          <p className="text-sm italic">"{voiceTranscript}"</p>
        </div>
      )}

      {!isListening && (
        <button
          onClick={onStartVoiceOrder}
          className={`${buttonClasses} w-full py-2 rounded-lg mt-3 flex items-center justify-center gap-2`}
        >
          <Mic size={16} />
          Resume Voice Order
        </button>
      )}

      <div className={`mt-3 text-xs ${highContrast ? 'text-yellow-200' : 'text-gray-500'}`}>
        <p><strong>Voice commands:</strong></p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li>"I would like one burger and two lemonades"</li>
          <li>"Add three wings to my order"</li>
          <li>"Place order" to complete</li>
          <li>"Cancel" to stop voice order</li>
        </ul>
      </div>
    </div>
  );
};

export default VoiceOrder;