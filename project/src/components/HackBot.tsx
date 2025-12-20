import React, { useState, useEffect } from 'react';
import { Bot, X } from 'lucide-react';

interface HackBotProps {
  message: string;
}

const HackBot: React.FC<HackBotProps> = ({ message }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      setIsTyping(true);
      setDisplayedMessage('');
      
      let index = 0;
      const typingInterval = setInterval(() => {
        if (index < message.length) {
          setDisplayedMessage(message.slice(0, index + 1));
          index++;
        } else {
          setIsTyping(false);
          clearInterval(typingInterval);
        }
      }, 30);

      return () => clearInterval(typingInterval);
    }
  }, [message]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-sm z-50">
      <div className="bg-gray-900/95 backdrop-blur-sm border border-green-500/30 rounded-xl p-4 shadow-2xl">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-black" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="font-bold text-green-400">HackBot420</h3>
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {displayedMessage}
              {isTyping && (
                <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse"></span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HackBot;