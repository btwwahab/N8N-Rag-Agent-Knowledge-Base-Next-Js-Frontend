import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  isDark: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, isDark }) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full space-y-3">
      <div
        className={`relative flex items-end gap-3 p-4 rounded-3xl backdrop-blur-lg transition-all duration-300 transform ${
          isFocused ? 'scale-[1.02] shadow-xl' : 'shadow-lg'
        } ${
          isDark
            ? 'bg-gray-800/80 border-2 border-gray-700/50 hover:border-gray-600/70'
            : 'bg-white/80 border-2 border-gray-200/50 hover:border-gray-300/70'
        } ${
          isFocused 
            ? isDark 
              ? 'border-blue-500/70 bg-gray-800/90' 
              : 'border-blue-400/70 bg-white/90'
            : ''
        }`}
      >
        {/* Decorative gradient border */}
        <div className={`absolute inset-0 rounded-3xl ${
          isDark
            ? 'bg-linear-to-br from-gray-600/10 to-gray-800/10'
            : 'bg-linear-to-br from-gray-100/30 to-white/20'
        } -z-10 blur-sm`}></div>

        {/* Optional attachment button */}
        <button
          className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
            isDark
              ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50'
              : 'text-gray-500 hover:text-gray-600 hover:bg-gray-100/50'
          }`}
          title="Attach file"
        >
          <Paperclip size={18} />
        </button>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Type your message... ✨"
          rows={1}
          disabled={isLoading}
          className={`flex-1 bg-transparent resize-none outline-none placeholder-gray-400 text-sm md:text-base max-h-[120px] font-medium tracking-wide ${
            isDark ? 'text-white' : 'text-gray-900'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        />

        {/* Optional emoji button */}
        <button
          className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
            isDark
              ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50'
              : 'text-gray-500 hover:text-gray-600 hover:bg-gray-100/50'
          }`}
          title="Add emoji"
        >
          <Smile size={18} />
        </button>

        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className={`relative p-3 rounded-2xl transition-all duration-300 shrink-0 overflow-hidden ${
            isDark
              ? 'bg-linear-to-br from-blue-600/90 to-indigo-700/90 hover:from-blue-700/90 hover:to-indigo-800/90 disabled:from-gray-600/50 disabled:to-gray-700/50'
              : 'bg-linear-to-br from-blue-500/90 to-indigo-600/90 hover:from-blue-600/90 hover:to-indigo-700/90 disabled:from-gray-300/50 disabled:to-gray-400/50'
          } text-white disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl`}
          title={isLoading ? "Sending..." : "Send message"}
        >
          <Send size={20} className={`transition-all duration-300 ${isLoading ? 'animate-pulse' : ''}`} />
          
          {/* Ripple effect */}
          <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
      
      {/* Enhanced help text */}
      <div className={`flex items-center justify-between text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        <span className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-current animate-pulse"></span>
          Press Enter to send • Shift+Enter for new line
        </span>
        <span className="font-mono tracking-wider">
          {input.length}/2000
        </span>
      </div>
    </div>
  );
};
