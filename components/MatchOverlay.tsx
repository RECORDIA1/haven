import React from 'react';
import { UserProfile, Translation } from '../types';
import { MessageSquare, X } from 'lucide-react';

interface MatchOverlayProps {
  userImage: string;
  matchedProfile: UserProfile;
  t: Translation;
  onKeepSwiping: () => void;
  onSendMessage: () => void;
}

const MatchOverlay: React.FC<MatchOverlayProps> = ({ 
  userImage, 
  matchedProfile, 
  t, 
  onKeepSwiping, 
  onSendMessage 
}) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 italic tracking-tighter mb-2" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
          It's a Match!
        </h1>
        <p className="text-white text-sm opacity-80">
          You and {matchedProfile.name} like each other.
        </p>
      </div>

      <div className="flex items-center justify-center gap-4 mb-16 relative w-full max-w-xs">
        {/* User Image */}
        <div className="relative w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] transform -rotate-6 translate-x-4 z-10">
          <img src={userImage} alt="You" className="w-full h-full object-cover" />
        </div>
        
        {/* Match Image */}
        <div className="relative w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] transform rotate-6 -translate-x-4 z-20">
          <img src={matchedProfile.images[0]} alt={matchedProfile.name} className="w-full h-full object-cover" />
        </div>
        
        {/* Heart Icon Floating */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 z-30 shadow-lg">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
           </svg>
        </div>
      </div>

      <div className="w-full max-w-xs space-y-4">
        <button 
          onClick={onSendMessage}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
        >
          <MessageSquare size={20} fill="currentColor" />
          {t.matches}
        </button>

        <button 
          onClick={onKeepSwiping}
          className="w-full bg-transparent border-2 border-white text-white font-bold py-3 rounded-full text-lg hover:bg-white/10 transition-colors"
        >
          Keep Swiping
        </button>
      </div>
    </div>
  );
};

export default MatchOverlay;