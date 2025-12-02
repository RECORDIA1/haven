import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Match, ChatMessage, Translation } from '../types';

interface ChatViewProps {
  match: Match;
  messages: ChatMessage[];
  t: Translation;
  onSend: (text: string) => void;
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ match, messages, t, onSend, onBack }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (inputText.trim()) {
      onSend(inputText);
      setInputText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-neutral-50 absolute inset-0 z-50">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-neutral-100 flex items-center shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2 text-neutral-500 hover:text-black">
          <ArrowLeft size={24} />
        </button>
        <div className="ml-2 flex items-center">
          <img 
            src={match.profile.images[0]} 
            alt={match.profile.name} 
            className="w-10 h-10 rounded-full object-cover border border-neutral-100"
          />
          <div className="ml-3">
            <h3 className="font-semibold text-sm">{match.profile.name}</h3>
            <span className="text-xs text-green-500 font-medium">Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-4 space-y-3 no-scrollbar">
        <div className="text-center text-xs text-neutral-300 my-4 uppercase tracking-widest">
            {new Date(match.timestamp).toLocaleDateString()}
        </div>
        
        {messages.length === 0 && (
            <div className="text-center text-neutral-400 text-sm mt-10 italic">
                Start the conversation with {match.profile.name}
            </div>
        )}

        {messages.map((msg) => {
          const isMe = msg.senderId === 'me';
          return (
            <div 
              key={msg.id} 
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                  isMe 
                    ? 'bg-black text-white rounded-br-none' 
                    : 'bg-white border border-neutral-100 text-neutral-800 rounded-bl-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white p-4 border-t border-neutral-100 pb-safe">
        <div className="flex items-center bg-neutral-100 rounded-full px-4 py-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.typeMessage}
            className="flex-grow bg-transparent border-none focus:outline-none text-sm py-2"
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`ml-2 p-2 rounded-full transition-colors ${
                inputText.trim() ? 'text-blue-600 bg-blue-50' : 'text-neutral-400'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;