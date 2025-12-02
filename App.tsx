import React, { useState, useEffect, useMemo } from 'react';
import { TRANSLATIONS, MOCK_PROFILES, MOCK_MATCHES, INITIAL_CHATS } from './constants';
import { ViewState, Language, UserProfile, Match, ChatDictionary, Transaction, SearchFilters } from './types';
import { saveUser, loadUser, saveMatches, loadMatches, saveChats, loadChats, saveTransactions, loadTransactions } from './services/storage';
import { cancelSubscription } from './services/stripeService';
import Navigation from './components/Navigation';
import SwipeDeck from './components/SwipeDeck';
import Matches from './components/Matches';
import ProfileView from './components/ProfileView';
import ChatView from './components/ChatView';
import MatchOverlay from './components/MatchOverlay';
import SearchView from './components/SearchView';
import SplashScreen from './components/SplashScreen';

// Mock User
const INITIAL_USER: UserProfile = {
  id: 'me',
  name: 'Alex',
  age: 25,
  bio: "Looking for a quiet place to work from home. I love jazz and plants.",
  budget: 1100,
  neighborhoods: ['Verdun'],
  images: [], // Should default to empty, handled by UI fallback
  attributes: [],
  isListing: false,
  isSubscribed: false,
  autoRenew: false
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [view, setView] = useState<ViewState>(ViewState.ONBOARDING);
  
  // Persistent State
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [chats, setChats] = useState<ChatDictionary>(INITIAL_CHATS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  // Search Filters State
  const [filters, setFilters] = useState<SearchFilters>({
    minBudget: 500,
    maxBudget: 3000,
    minAge: 18,
    maxAge: 45,
    hobbies: [],
    neighborhoods: []
  });

  // Active chat session
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  
  // Match Celebration State
  const [showMatchOverlay, setShowMatchOverlay] = useState(false);
  const [latestMatchProfile, setLatestMatchProfile] = useState<UserProfile | null>(null);

  const t = TRANSLATIONS[language];

  // Load data on mount
  useEffect(() => {
    const loadedUser = loadUser();
    const loadedMatches = loadMatches();
    const loadedChats = loadChats();
    const loadedTx = loadTransactions();

    if (loadedUser) setUser(loadedUser);
    if (loadedMatches) setMatches(loadedMatches);
    if (loadedChats) setChats(loadedChats);
    if (loadedTx) setTransactions(loadedTx);
  }, []);

  // Save data on change
  useEffect(() => {
    if (user.id !== 'me' || user.name !== 'Alex') { 
        saveUser(user);
    }
  }, [user]);

  useEffect(() => {
    saveMatches(matches);
  }, [matches]);

  useEffect(() => {
    saveChats(chats);
  }, [chats]);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  // Filtering Logic
  const filteredProfiles = useMemo(() => {
    return MOCK_PROFILES.filter(profile => {
        // Budget Filter
        if (profile.budget > filters.maxBudget) return false;
        
        // Age Filter (Only for non-listing profiles, usually)
        if (!profile.isListing && (profile.age < filters.minAge || profile.age > filters.maxAge)) return false;

        // Neighborhood Filter
        if (filters.neighborhoods.length > 0) {
            const hasNeighborhood = profile.neighborhoods.some(n => filters.neighborhoods.includes(n));
            if (!hasNeighborhood) return false;
        }

        // Hobbies Filter (Optional: Show if matches ANY hobby, or remove logic to be permissive)
        if (filters.hobbies.length > 0) {
            const hasHobby = filters.hobbies.some(h => profile.attributes.includes(h));
            if (!hasHobby) return false;
        }

        return true;
    });
  }, [filters]);

  // Handlers
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en');
  };

  const handleUnlock = (matchId: string, transaction?: Transaction) => {
    setMatches(prev => prev.map(m => 
        m.id === matchId ? { ...m, isUnlocked: true } : m
    ));
    if (transaction) {
        setTransactions(prev => [transaction, ...prev]);
    }
  };

  const handleSubscribe = (transaction: Transaction) => {
      const now = new Date();
      // Add 30 days
      const expiryDate = new Date(now.setDate(now.getDate() + 30));
      
      const updatedUser: UserProfile = { 
          ...user, 
          isSubscribed: true,
          autoRenew: true,
          subscriptionExpiryDate: expiryDate.toISOString()
      };
      
      setUser(updatedUser);
      setTransactions(prev => [transaction, ...prev]);
  };

  const handleCancelSubscription = async () => {
      try {
          await cancelSubscription();
          const updatedUser: UserProfile = {
              ...user,
              autoRenew: false
          };
          setUser(updatedUser);
      } catch (e) {
          console.error("Failed to cancel subscription", e);
          alert("Could not cancel subscription. Please try again.");
      }
  };

  const handleMatch = (profile: UserProfile) => {
      // Simulate network delay slightly
      setTimeout(() => {
          const newMatch: Match = {
              id: `m${Date.now()}`,
              profile: profile,
              isUnlocked: false, // Locked by default
              timestamp: new Date().toISOString()
          };
          setMatches(prev => [newMatch, ...prev]);
          
          // Trigger Overlay
          setLatestMatchProfile(profile);
          setShowMatchOverlay(true);
      }, 500);
  };

  const closeMatchOverlay = () => {
      setShowMatchOverlay(false);
      setLatestMatchProfile(null);
  };

  const goToChatFromOverlay = () => {
      closeMatchOverlay();
      setView(ViewState.MATCHES);
  };

  const handleOpenChat = (match: Match) => {
    setActiveMatch(match);
    setView(ViewState.CHAT);
  };

  const handleSendMessage = (text: string) => {
    if (!activeMatch) return;

    const newMessage = {
        id: `msg-${Date.now()}`,
        senderId: 'me',
        text: text,
        timestamp: new Date().toISOString()
    };

    // Update Chats
    setChats(prev => {
        const matchChats = prev[activeMatch.id] || [];
        return {
            ...prev,
            [activeMatch.id]: [...matchChats, newMessage]
        };
    });

    // Update Match last message preview
    setMatches(prev => prev.map(m => 
        m.id === activeMatch.id 
        ? { ...m, lastMessage: text } 
        : m
    ));
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
      setUser(updatedUser);
      saveUser(updatedUser);
  };
  
  const handleApplyFilters = () => {
      alert(`Filters applied! Found ${filteredProfiles.length} matches.`);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      
      {/* Splash Screen */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        
        {/* Onboarding View */}
        {view === ViewState.ONBOARDING && !showSplash && (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative overflow-hidden animate-in fade-in duration-500">
                {/* Background Accent */}
                <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[500px] bg-neutral-50 rounded-[100%] z-0 transform -rotate-6"></div>

                <div className="relative z-10 w-full max-w-sm">
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 border-4 border-black rounded-full flex items-center justify-center">
                            <div className="w-8 h-10 border-2 border-black rounded-t-full mt-2"></div>
                        </div>
                    </div>
                    
                    <h1 className="text-4xl font-bold text-center tracking-tight mb-2">HAVEN</h1>
                    <p className="text-neutral-500 text-center mb-12">{t.findHaven}</p>

                    <button 
                        onClick={() => setView(ViewState.HOME)}
                        className="w-full bg-black text-white font-semibold py-4 rounded-xl shadow-lg hover:bg-neutral-800 transition-all transform hover:scale-[1.02] mb-4"
                    >
                        {t.start}
                    </button>

                    <button 
                        onClick={() => setView(ViewState.HOME)}
                        className="w-full bg-white text-black border border-neutral-200 font-medium py-4 rounded-xl hover:bg-neutral-50 transition-colors"
                    >
                        {t.login}
                    </button>

                    <div className="mt-8 flex justify-center">
                        <button 
                            onClick={toggleLanguage}
                            className="text-xs font-bold text-neutral-400 hover:text-black uppercase tracking-widest"
                        >
                            {language === 'en' ? 'Français' : 'English'}
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* Chat View Overlay */}
        {view === ViewState.CHAT && activeMatch && (
            <div className="max-w-md mx-auto h-screen relative shadow-2xl overflow-hidden z-[50]">
                <ChatView 
                    match={activeMatch}
                    messages={chats[activeMatch.id] || []}
                    t={t}
                    onSend={handleSendMessage}
                    onBack={() => setView(ViewState.MATCHES)}
                />
            </div>
        )}

        {/* Main App Content */}
        {view !== ViewState.ONBOARDING && (
            <>
                {/* Match Celebration Overlay */}
                {showMatchOverlay && latestMatchProfile && (
                    <MatchOverlay 
                        userImage={user.images[0] || ""} 
                        matchedProfile={latestMatchProfile}
                        t={t}
                        onKeepSwiping={closeMatchOverlay}
                        onSendMessage={goToChatFromOverlay}
                    />
                )}

                {/* Header */}
                {view !== ViewState.PROFILE && view !== ViewState.CHAT && (
                    <header className="px-6 pt-6 pb-2 flex justify-between items-center bg-white sticky top-0 z-10">
                        <div className="font-bold tracking-tight text-lg flex items-center">
                            <span className="text-red-500 mr-1">Haven</span>
                        </div>
                        <button onClick={toggleLanguage} className="text-xs font-semibold text-neutral-400 uppercase">
                            {language}
                        </button>
                    </header>
                )}

                {/* Views */}
                <main className="h-full">
                    {view === ViewState.HOME && (
                        <div className="h-[calc(100vh-140px)]">
                            <SwipeDeck profiles={filteredProfiles} t={t} onMatch={handleMatch} />
                        </div>
                    )}
                    
                    {view === ViewState.SEARCH && (
                        <SearchView 
                            t={t}
                            profiles={filteredProfiles}
                            filters={filters}
                            onUpdateFilters={setFilters}
                            onApply={handleApplyFilters}
                        />
                    )}

                    {view === ViewState.MATCHES && (
                        <Matches 
                            matches={matches} 
                            t={t} 
                            isSubscribed={user.isSubscribed || false}
                            onUnlock={(id, tx) => handleUnlock(id, tx)}
                            onSubscribe={(tx) => handleSubscribe(tx)}
                            onOpenChat={handleOpenChat}
                        />
                    )}

                    {view === ViewState.PROFILE && (
                        <ProfileView 
                            user={user} 
                            transactions={transactions}
                            t={t} 
                            lang={language}
                            onUpdate={handleUpdateUser}
                            onLogout={() => {
                                localStorage.removeItem('haven_user_v1'); 
                                setView(ViewState.ONBOARDING);
                            }}
                            onCancelSubscription={handleCancelSubscription}
                        />
                    )}
                </main>

                <Navigation currentView={view} setView={setView} language={language} />
            </>
        )}
      </div>
    </div>
  );
};

export default App;