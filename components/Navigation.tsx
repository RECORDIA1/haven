import React from 'react';
import { Home, Search, MessageSquare, User } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  language: 'en' | 'fr';
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, language }) => {
  const navItems = [
    { id: ViewState.HOME, icon: Home, label: language === 'en' ? 'Home' : 'Accueil' },
    { id: ViewState.SEARCH, icon: Search, label: language === 'en' ? 'Search' : 'Rech.' },
    { id: ViewState.MATCHES, icon: MessageSquare, label: language === 'en' ? 'Chat' : 'Chat' },
    { id: ViewState.PROFILE, icon: User, label: language === 'en' ? 'Profile' : 'Profil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-100 pb-safe pt-2 px-6 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] z-50">
      <div className="flex justify-between items-center max-w-md mx-auto h-16">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center justify-center w-12 h-12 transition-colors duration-200 ${
                isActive ? 'text-black' : 'text-neutral-300 hover:text-neutral-500'
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;