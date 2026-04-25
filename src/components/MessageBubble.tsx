import React from 'react';
import { User, Bot } from 'lucide-react';
import { FormattedText } from '../utils/messageFormatter';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface MessageBubbleProps {
  message: Message;
  isDark: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isDark }) => {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 animate-slideIn group`}>
      {/* Avatar for AI messages */}
      {!isUser && (
        <div className={`shrink-0 mr-3 mt-1 transition-all duration-300 group-hover:scale-110 ${
          isDark ? 'text-emerald-400' : 'text-emerald-600'
        }`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
            isDark 
              ? 'bg-linear-to-br from-emerald-500 to-teal-600' 
              : 'bg-linear-to-br from-emerald-400 to-teal-500'
          }`}>
            <Bot size={18} className="text-white" />
          </div>
        </div>
      )}
      
      <div className="flex flex-col max-w-xs sm:max-w-sm lg:max-w-md xl:max-w-lg">
        {/* Message bubble */}
        <div
          className={`relative px-5 py-4 rounded-3xl backdrop-blur-lg transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1 shadow-lg hover:shadow-xl ${
            isUser
              ? isDark
                ? 'bg-linear-to-br from-blue-600/90 to-indigo-700/90 text-white rounded-br-lg border border-blue-500/30'
                : 'bg-linear-to-br from-blue-500/90 to-indigo-600/90 text-white rounded-br-lg border border-blue-400/30'
              : isDark
              ? 'bg-linear-to-br from-gray-800/95 to-gray-900/95 text-gray-100 rounded-bl-lg border border-gray-700/50'
              : 'bg-linear-to-br from-white/95 to-gray-50/95 text-gray-900 rounded-bl-lg border border-gray-200/50 shadow-sm'
          }`}
        >
          {/* Message content with enhanced typography and formatting */}
          <div className="prose prose-sm max-w-none">
            {isUser ? (
              <p className={`text-sm md:text-base leading-relaxed wrap-break-word font-medium tracking-wide ${
                isUser 
                  ? 'text-white' 
                  : isDark 
                    ? 'text-gray-100' 
                    : 'text-gray-900'
              }`}>
                {message.content}
              </p>
            ) : (
              <div className={`text-sm md:text-base leading-relaxed ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>
                <FormattedText content={message.content} isDark={isDark} />
              </div>
            )}
          </div>
          
          {/* Timestamp with enhanced styling */}
          <div className={`text-xs mt-3 flex items-center gap-1 ${
            isUser 
              ? 'text-blue-100/80 justify-end' 
              : isDark 
                ? 'text-gray-400 justify-start' 
                : 'text-gray-500 justify-start'
          }`}>
            <span className="font-mono tracking-wider">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {isUser && (
              <div className="w-1 h-1 rounded-full bg-blue-200/60 animate-pulse"></div>
            )}
          </div>

          {/* Decorative gradient border */}
          <div className={`absolute inset-0 rounded-3xl ${
            isUser
              ? 'bg-linear-to-br from-blue-400/20 to-indigo-600/20'
              : isDark
                ? 'bg-linear-to-br from-gray-600/10 to-gray-800/10'
                : 'bg-linear-to-br from-gray-100/50 to-white/30'
          } -z-10 blur-sm`}></div>
        </div>
      </div>

      {/* Avatar for user messages */}
      {isUser && (
        <div className={`shrink-0 ml-3 mt-1 transition-all duration-300 group-hover:scale-110 ${
          isDark ? 'text-blue-400' : 'text-blue-600'
        }`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
            isDark 
              ? 'bg-linear-to-br from-blue-500 to-indigo-600' 
              : 'bg-linear-to-br from-blue-400 to-indigo-500'
          }`}>
            <User size={18} className="text-white" />
          </div>
        </div>
      )}
    </div>
  );
};

export const UserMessage: React.FC<{ content: string; timestamp: Date; isDark: boolean }> = ({
  content,
  timestamp,
  isDark,
}) => (
  <MessageBubble
    message={{ id: Math.random().toString(), content, sender: 'user', timestamp }}
    isDark={isDark}
  />
);

export const AIMessage: React.FC<{ content: string; timestamp: Date; isDark: boolean }> = ({
  content,
  timestamp,
  isDark,
}) => (
  <MessageBubble
    message={{ id: Math.random().toString(), content, sender: 'ai', timestamp }}
    isDark={isDark}
  />
);
