'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Settings } from 'lucide-react';
import { MessageBubble, Message } from '@/components/MessageBubble';
import { TypingDots } from '@/components/TypingDots';
import { ChatInput } from '@/components/ChatInput';
import { sendToN8N, getWebhookUrl, N8NResponse } from '@/lib/n8nService';

export default function ChatPage() {
  const [isDark, setIsDark] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState(getWebhookUrl());
  const [settingsInput, setSettingsInput] = useState(webhookUrl);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting message
  useEffect(() => {
    const initialMessage: Message = {
      id: '1',
      content: 'Hi 👋 I’m Aziona, your Aziona Mall assistant. How can I help you today?',
      sender: 'ai',
      timestamp: new Date(),
    };
    setMessages([initialMessage]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (userMessage: string) => {
    // Add user message to chat
    const newUserMessage: Message = {
      id: Date.now().toString(),
      content: userMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      // Send to n8n webhook
      const response: N8NResponse = await sendToN8N({
        message: userMessage,
        webhookUrl,
      });

      if (response.success && response.data) {
        const aiReply: Message = {
          id: (Date.now() + 1).toString(),
          content: response.data.message,
          sender: 'ai',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiReply]);
      } else {
        // Error message from n8n
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: `❌ ${response.error || 'Failed to get response from n8n'}`,
          sender: 'ai',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '❌ An unexpected error occurred. Please try again.',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSettings = () => {
    setWebhookUrl(settingsInput);
    setShowSettings(false);
    localStorage.setItem('n8n_webhook_url', settingsInput);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950'
          : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
      }`}
    >
      {/* Header */}
      <header
        className={`backdrop-blur-md border-b transition-all ${
          isDark
            ? 'bg-gray-950/40 border-gray-800/50'
            : 'bg-white/40 border-gray-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              💬 AZIONA Mall
            </h1>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Powered by Aziona
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all hover:scale-110 ${
                isDark
                  ? 'bg-gray-800/50 hover:bg-gray-700/50 text-yellow-400'
                  : 'bg-gray-200/50 hover:bg-gray-300/50 text-gray-800'
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {/* <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-full transition-all hover:scale-110 ${
                isDark
                  ? 'bg-gray-800/50 hover:bg-gray-700/50 text-white'
                  : 'bg-gray-200/50 hover:bg-gray-300/50 text-gray-800'
              }`}
            >
              <Settings size={20} />
            </button> */}
          </div>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div
          className={`backdrop-blur-md border-b transition-all ${
            isDark
              ? 'bg-gray-900/40 border-gray-800/50'
              : 'bg-white/40 border-gray-200/50'
          }`}
        >
          <div className="max-w-4xl mx-auto px-4 py-4 space-y-3">
            <label className={`block text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              n8n Webhook URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={settingsInput}
                onChange={(e) => setSettingsInput(e.target.value)}
                placeholder="https://your-n8n-instance.com/webhook/your-workflow"
                className={`flex-1 px-3 py-2 rounded-lg text-sm outline-none backdrop-blur-sm transition-all ${
                  isDark
                    ? 'bg-gray-800/50 border border-gray-700/50 text-white placeholder-gray-500'
                    : 'bg-white/50 border border-gray-300/50 text-gray-900 placeholder-gray-400'
                }`}
              />
              <button
                onClick={handleSaveSettings}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isDark
                    ? 'bg-green-600/80 hover:bg-green-700/80 text-white'
                    : 'bg-green-500/80 hover:bg-green-600/80 text-white'
                }`}
              >
                Save
              </button>
            </div>
            {!settingsInput && (
              <p className="text-xs text-orange-500">⚠️ Webhook URL is not set. Chat will not work.</p>
            )}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <main className="max-w-7xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-200px)] overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4 mb-6 scrollbar-hide">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className={`text-center text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                No messages yet. Start a conversation!
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} isDark={isDark} />
              ))}
              {isLoading && <TypingDots isDark={isDark} />}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <ChatInput onSend={handleSendMessage} isLoading={isLoading} isDark={isDark} />
      </main>
    </div>
  );
}
