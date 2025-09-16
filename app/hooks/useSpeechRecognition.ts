"use client";

import { useState, useEffect, useRef } from 'react';
import { MenuItem, CartItem } from '../types';

export const useSpeechRecognition = (
  customerName: string,
  cart: CartItem[],
  menuItems: { [key: string]: MenuItem[] },
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>,
  setCustomerName: React.Dispatch<React.SetStateAction<string>>,
  placeOrder: () => void
) => {
  const [isListening, setIsListening] = useState(false);
  const [voiceInstructions, setVoiceInstructions] = useState('');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ("webkitSpeechRecognition" in window) {
      recognitionRef.current = new (window as any).webkitSpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setVoiceTranscript(finalTranscript || interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        speak("Sorry, I didn't catch that. Please try again.");
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening]);

  useEffect(() => {
    if (!voiceTranscript || !isListening) return;

    const transcript = voiceTranscript.toLowerCase();

    if (!customerName) {
      setCustomerName(voiceTranscript);
      speak(
        `Thank you ${voiceTranscript}. Now please tell me what you'd like to order. For example, say "I would like one burger and two lemonades".`
      );
      setVoiceInstructions("Now please tell me what you'd like to order");
    } else {
      const items = parseVoiceOrder(transcript);
      if (items.length > 0) {
        addVoiceItemsToCart(items);
        speak(
          `I've added ${items
            .map((i) => `${i.quantity} ${i.name}`)
            .join(
              " and "
            )} to your cart. Would you like to add anything else? If not, say "place order".`
        );
        setVoiceInstructions(
          'Would you like to add anything else? Say "place order" when done'
        );
      } else if (transcript.includes("place order")) {
        placeOrder();
      } else if (transcript.includes("cancel") || transcript.includes("stop")) {
        stopVoiceOrder();
        speak("Voice order cancelled");
      } else {
        speak(
          "I didn't understand that. Please try again or say specific items like 'one burger and two lemonades'."
        );
      }
    }

    setVoiceTranscript("");
  }, [voiceTranscript]);

  const parseVoiceOrder = (transcript: string) => {
    const menuItemsList = Object.values(menuItems).flat();
    const items: (MenuItem & { quantity: number })[] = [];

    const quantities =
      transcript.match(/\b(one|two|three|four|five|1|2|3|4|5)\b/g) || [];
    const itemNames =
      transcript.match(
        /\b(burger|salmon|pasta|wings|mozzarella|bruschetta|cake|tiramisu|lemonade|tea)\b/g
      ) || [];

    quantities.forEach((q, i) => {
      const name = itemNames[i];
      if (name) {
        const quantity = isNaN(q as any)
          ? { one: 1, two: 2, three: 3, four: 4, five: 5 }[q as keyof object] || 1
          : parseInt(q);
        const menuItem = menuItemsList.find((item) =>
          item.name.toLowerCase().includes(name)
        );

        if (menuItem) {
          items.push({ ...menuItem, quantity });
        }
      }
    });

    return items;
  };

  const addVoiceItemsToCart = (items: (MenuItem & { quantity: number })[]) => {
    items.forEach((item) => {
      const existingItem = cart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        setCart(
          cart.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
              : cartItem
          )
        );
      } else {
        setCart([...cart, { ...item, quantity: item.quantity }]);
      }
    });
  };

  const startVoiceOrder = () => {
    if (!recognitionRef.current) {
      speak(
        "Voice recognition is not supported in your browser. Please use Chrome or Edge."
      );
      return;
    }

    setCart([]);
    setCustomerName("");
    setVoiceInstructions("Please state your name");
    speak("Welcome to voice ordering. Please state your name.");
    setIsListening(true);
    recognitionRef.current.start();
  };

  const stopVoiceOrder = () => {
    setIsListening(false);
    setVoiceInstructions("");
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    }
  };

  return {
    isListening,
    voiceInstructions,
    voiceTranscript,
    startVoiceOrder,
    stopVoiceOrder,
    speak
  };
};