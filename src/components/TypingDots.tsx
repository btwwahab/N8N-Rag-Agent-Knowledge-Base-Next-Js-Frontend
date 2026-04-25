import React from 'react';
import { Bot } from 'lucide-react';

interface TypingDotsProps {
  isDark: boolean;
}

export const TypingDots: React.FC<TypingDotsProps> = ({ isDark }) => {
  return (
    <div className="flex justify-start mb-6 animate-slideInLeft group">
      {/* AI Avatar */}
      <div className={`shrink-0 mr-3 mt-1 transition-all duration-300 group-hover:scale-110 ${
        isDark ? 'text-emerald-400' : 'text-emerald-600'
      }`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
          isDark 
            ? 'bg-linear-to-br from-emerald-500 to-teal-600' 
            : 'bg-linear-to-br from-emerald-400 to-teal-500'
        }`}>
          <Bot size={18} className="text-white animate-pulse" />
        </div>
      </div>

      <div className="flex flex-col max-w-xs sm:max-w-sm lg:max-w-md">
        {/* Typing bubble */}
        <div
          className={`relative px-5 py-4 rounded-3xl rounded-bl-lg backdrop-blur-lg transition-all duration-300 shadow-lg ${
            isDark
              ? 'bg-linear-to-br from-gray-800/95 to-gray-900/95 border border-gray-700/50'
              : 'bg-linear-to-br from-white/95 to-gray-50/95 border border-gray-200/50 shadow-sm'
          }`}
        >
          {/* Enhanced typing dots */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span
                className={`h-2.5 w-2.5 rounded-full animate-bounce shadow-sm ${
                  isDark 
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500' 
                    : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                }`}
                style={{ animationDelay: '0ms' }}
              />
              <span
                className={`h-2.5 w-2.5 rounded-full animate-bounce shadow-sm ${
                  isDark 
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500' 
                    : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                }`}
                style={{ animationDelay: '150ms' }}
              />
              <span
                className={`h-2.5 w-2.5 rounded-full animate-bounce shadow-sm ${
                  isDark 
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500' 
                    : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                }`}
                style={{ animationDelay: '300ms' }}
              />
            </div>
            <span className={`text-sm font-medium tracking-wide ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              AI is thinking
            </span>
          </div>

          {/* Decorative gradient border */}
          <div className={`absolute inset-0 rounded-3xl ${
            isDark
              ? 'bg-linear-to-br from-gray-600/10 to-gray-800/10'
              : 'bg-linear-to-br from-gray-100/50 to-white/30'
          } -z-10 blur-sm`}></div>
        </div>
      </div>
    </div>
  );
};

export const TypingIndicator: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div className="flex items-center gap-2 text-xs mt-2 ml-12 animate-fadeInUp">
    <div className="flex gap-1">
      <span className={`w-1 h-1 rounded-full animate-pulse ${
        isDark ? 'bg-emerald-400' : 'bg-emerald-600'
      }`} style={{ animationDelay: '0ms' }} />
      <span className={`w-1 h-1 rounded-full animate-pulse ${
        isDark ? 'bg-emerald-400' : 'bg-emerald-600'
      }`} style={{ animationDelay: '200ms' }} />
      <span className={`w-1 h-1 rounded-full animate-pulse ${
        isDark ? 'bg-emerald-400' : 'bg-emerald-600'
      }`} style={{ animationDelay: '400ms' }} />
    </div>
    <span className={`font-medium tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
      n8n is processing your request...
    </span>
  </div>
);
