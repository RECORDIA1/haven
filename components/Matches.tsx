import React, { useState } from 'react';
import { Lock, ChevronRight, X, CreditCard, CheckCircle, Loader2, Sparkles, Search, ArrowLeft } from 'lucide-react';
import { Match, Translation, Transaction } from '../types';
import { processPayment } from '../services/stripeService';

interface MatchesProps {
  matches: Match[];
  t: Translation;
  isSubscribed: boolean;
  onUnlock: (id: string, transaction?: Transaction) => void;
  onSubscribe: (transaction: Transaction) => void;
  onOpenChat: (match: Match) => void;
}

const AppleLogo = () => (
  <svg viewBox="0 0 384 512" fill="currentColor" height="1.2em" width="1.2em" className="mb-0.5">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 79.9c14.2 40.2 40.8 81.7 70.4 83.4 30.9 1.7 41.5-20.7 78.6-20.7 35.5 0 49.4 21.6 83.2 21.6 33.8 0 54.5-44.1 68.7-83.3q9-24.9 16.5-54.8c-25.6-9.1-46.7-27.4-46.9-57.1zM151.8 131c26.9-33.8 23.3-70 21.2-76-29.2 3.1-64.1 21.8-82.6 51.2-16.7 26.6-13.8 68.3 2.1 75.3 4.2.3 35.8-.3 59.3-30.5z" />
  </svg>
);

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" width="1.2em" height="1.2em" className="mb-0.5">
      <path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .533 5.347.533 12S5.867 24 12.48 24c3.507 0 6.187-1.16 8.28-3.347C23.013 18.36 23.68 15.227 23.68 12.653c0-.627-.053-1.04-.16-1.733H12.48z" />
  </svg>
);

const Matches: React.FC<MatchesProps> = ({ matches, t, isSubscribed, onUnlock, onSubscribe, onOpenChat }) => {
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [paymentStep, setPaymentStep] = useState<'plan' | 'method' | 'processing' | 'success'>('plan');
  const [selectedPlanType, setSelectedPlanType] = useState<'one_time' | 'subscription' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const newMatches = matches.filter(m => !m.isUnlocked); 
  const messageList = matches.filter(m => m.isUnlocked);

  const handleMatchClick = (match: Match) => {
    if (match.isUnlocked) {
      onOpenChat(match);
    } else {
      setSelectedMatch(match);
      setPaymentStep('plan');
      setSelectedPlanType(null);
      setErrorMessage(null);
      // Reset form
      setCardNumber('');
      setExpiry('');
      setCvc('');
    }
  };

  const handleSelectPlan = (type: 'one_time' | 'subscription') => {
    if (type === 'one_time' && isSubscribed && selectedMatch) {
        // Free unlock for subscribers
        onUnlock(selectedMatch.id);
        setSelectedMatch(null);
        return;
    }
    setSelectedPlanType(type);
    setPaymentStep('method');
  };

  const handlePay = async () => {
    if (!selectedPlanType) return;
    
    setPaymentStep('processing');
    setErrorMessage(null);

    const amount = selectedPlanType === 'one_time' ? 10.00 : 15.00;
    const matchId = selectedMatch?.id;

    try {
        const transaction = await processPayment(selectedPlanType, amount, matchId);
        setPaymentStep('success');
        
        setTimeout(() => {
            if (selectedPlanType === 'subscription') {
                onSubscribe(transaction);
                if (selectedMatch) onUnlock(selectedMatch.id);
            } else {
                if (selectedMatch) onUnlock(selectedMatch.id, transaction);
            }
            
            setSelectedMatch(null);
            setPaymentStep('plan');
        }, 1500);
    } catch (error) {
        setPaymentStep('method'); // Go back to method to retry
        setErrorMessage("Payment failed. Please try again.");
    }
  };

  // Format card input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    // Add spaces every 4 digits
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2);
    }
    setExpiry(value);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={16} />
            <input 
                type="text" 
                placeholder="Search matches" 
                className="w-full bg-neutral-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-300"
            />
        </div>
      </div>

      <div className="overflow-y-auto flex-grow pb-24 no-scrollbar">
          
          {/* New Matches Section (Horizontal Scroll) */}
          <div className="px-4 py-2">
            <h2 className="text-xs font-bold text-red-500 uppercase tracking-wider mb-3">
                New Matches <span className="bg-red-500 text-white rounded-full px-1.5 py-0.5 ml-1">{newMatches.length}</span>
            </h2>
            <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
                {newMatches.length === 0 && (
                    <div className="text-xs text-neutral-400 italic">No pending matches.</div>
                )}
                {newMatches.map(match => (
                    <div 
                        key={match.id} 
                        className="flex flex-col items-center flex-shrink-0 cursor-pointer"
                        onClick={() => handleMatchClick(match)}
                    >
                        <div className="relative w-16 h-16 mb-1">
                            <img 
                                src={match.profile.images[0]} 
                                className="w-full h-full rounded-full object-cover border-2 border-red-500 p-0.5 filter blur-[1px]" // Blur locked matches slightly
                                alt={match.profile.name}
                            />
                             <div className="absolute inset-0 bg-black/10 rounded-full flex items-center justify-center">
                                <Lock size={20} className="text-white drop-shadow-md" />
                            </div>
                        </div>
                        <span className="text-xs font-semibold text-neutral-800">{match.profile.name}</span>
                    </div>
                ))}
            </div>
          </div>

          <div className="h-px bg-neutral-100 mx-4 mb-4"></div>

          {/* Messages Section (Vertical List) */}
          <div className="px-4">
             <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-wider mb-3">Messages</h2>
             {messageList.length === 0 ? (
                <div className="text-center py-10 text-neutral-400 text-sm">
                    <p>No messages yet.</p>
                    <p className="text-xs mt-1">Tap a new match above to start chatting.</p>
                </div>
             ) : (
                 <div className="space-y-4">
                     {messageList.map(match => (
                         <div 
                            key={match.id} 
                            onClick={() => handleMatchClick(match)}
                            className="flex items-center cursor-pointer active:bg-neutral-50 transition-colors -mx-2 p-2 rounded-xl"
                         >
                            <div className="relative">
                                <img 
                                    src={match.profile.images[0]} 
                                    className="w-16 h-16 rounded-full object-cover"
                                    alt={match.profile.name}
                                />
                                {/* Online indicator could go here */}
                            </div>
                            <div className="ml-3 flex-grow border-b border-neutral-50 pb-4 mb-[-16px]">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-semibold text-neutral-900">{match.profile.name}</h3>
                                    {/* <span className="text-xs text-neutral-400">10m</span> */}
                                </div>
                                <p className="text-sm text-neutral-500 line-clamp-1 mt-0.5">
                                    {match.lastMessage || "Start the conversation!"}
                                </p>
                            </div>
                         </div>
                     ))}
                 </div>
             )}
          </div>
      </div>

      {/* Payment Modal */}
      {selectedMatch && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300 relative overflow-hidden">
                
                {/* Header Actions */}
                <div className="flex justify-between items-center mb-4">
                     {paymentStep === 'method' && (
                        <button 
                            onClick={() => setPaymentStep('plan')}
                            className="p-2 -ml-2 text-neutral-400 hover:text-black transition-colors"
                        >
                            <ArrowLeft size={20} />
                        </button>
                    )}
                    <div className="flex-grow"></div>
                    <button 
                        onClick={() => setSelectedMatch(null)} 
                        className="p-2 -mr-2 text-neutral-400 hover:text-black transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {paymentStep === 'plan' && (
                    <div className="animate-in slide-in-from-right-4 duration-300">
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="relative mb-4">
                                <img 
                                    src={selectedMatch.profile.images[0]} 
                                    alt={selectedMatch.profile.name} 
                                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" 
                                />
                                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white p-2 rounded-full border-4 border-white shadow-sm">
                                    <Lock size={18} />
                                </div>
                            </div>
                            <h2 className="text-xl font-bold mb-1">{t.unlockChat}</h2>
                            <p className="text-sm text-neutral-500 max-w-[200px]">
                                {isSubscribed ? t.included : `Reveal ${selectedMatch.profile.name}'s profile and start chatting.`}
                            </p>
                        </div>

                        <div className="space-y-3">
                            <button 
                                onClick={() => handleSelectPlan('one_time')}
                                className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-3.5 rounded-full shadow-md hover:shadow-lg transition-all flex justify-between px-6 items-center"
                            >
                                <span className="flex items-center">
                                    {isSubscribed ? <Sparkles size={18} className="mr-2"/> : <CreditCard size={18} className="mr-2"/>} 
                                    {isSubscribed ? t.unlockIncluded : 'Unlock Match'}
                                </span>
                                <span>{isSubscribed ? 'Free' : t.unlockPrice}</span>
                            </button>

                            {!isSubscribed && (
                                <>
                                    <div className="relative py-2">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-neutral-200"></span>
                                        </div>
                                        <div className="relative flex justify-center text-xs uppercase font-bold tracking-wider">
                                            <span className="bg-white px-2 text-neutral-300">{t.or}</span>
                                        </div>
                                    </div>

                                    <button 
                                        onClick={() => handleSelectPlan('subscription')}
                                        className="w-full bg-white border-2 border-neutral-200 text-neutral-500 font-bold py-3.5 rounded-full hover:bg-neutral-50 transition-colors flex justify-between px-6"
                                    >
                                        <span>Haven Gold</span>
                                        <span>{t.subscribePrice}</span>
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {paymentStep === 'method' && (
                    <div className="animate-in slide-in-from-right-4 duration-300">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold">Payment Method</h2>
                            <p className="text-sm text-neutral-500">
                                {selectedPlanType === 'subscription' ? 'Haven Gold Monthly' : 'One-time Unlock'} • 
                                <span className="font-semibold text-black ml-1">
                                    {selectedPlanType === 'subscription' ? '$15.00' : '$10.00'}
                                </span>
                            </p>
                        </div>

                        {errorMessage && (
                            <div className="bg-red-50 text-red-500 text-xs font-medium p-3 rounded-xl mb-4 flex items-center">
                                <span className="mr-2">●</span> {errorMessage}
                            </div>
                        )}

                        <div className="space-y-3">
                            {/* Apple Pay */}
                            <button 
                                onClick={handlePay}
                                className="w-full bg-black text-white font-medium py-3.5 rounded-xl shadow-sm hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="text-sm">Pay with</span> <AppleLogo /> <span className="font-bold text-lg leading-none">Pay</span>
                            </button>

                            {/* Google Pay */}
                            <button 
                                onClick={handlePay}
                                className="w-full bg-black text-white font-medium py-3.5 rounded-xl shadow-sm hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="text-sm">Pay with</span> <GoogleLogo /> <span className="font-bold text-lg leading-none">Pay</span>
                            </button>

                            <div className="relative py-2">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-neutral-200"></span>
                                </div>
                                <div className="relative flex justify-center text-xs uppercase font-bold tracking-wider">
                                    <span className="bg-white px-2 text-neutral-300">Or Pay with Card</span>
                                </div>
                            </div>

                            {/* Card Details Form */}
                            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 space-y-3">
                                <div>
                                    <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Card Number</label>
                                    <div className="relative">
                                        <CreditCard size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                                        <input 
                                            type="text" 
                                            placeholder="0000 0000 0000 0000"
                                            value={cardNumber}
                                            onChange={handleCardNumberChange}
                                            className="w-full bg-white border border-neutral-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-1">
                                        <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">Expiry</label>
                                        <input 
                                            type="text" 
                                            placeholder="MM/YY"
                                            value={expiry}
                                            onChange={handleExpiryChange}
                                            className="w-full bg-white border border-neutral-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">CVC</label>
                                        <input 
                                            type="text" 
                                            placeholder="123"
                                            maxLength={4}
                                            value={cvc}
                                            onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                                            className="w-full bg-white border border-neutral-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handlePay}
                                disabled={cardNumber.length < 16}
                                className={`w-full font-bold py-3.5 rounded-full shadow-md transition-all ${
                                    cardNumber.length >= 16 
                                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-lg' 
                                        : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                                }`}
                            >
                                Pay {selectedPlanType === 'subscription' ? '$15.00' : '$10.00'}
                            </button>
                        </div>
                    </div>
                )}

                {paymentStep === 'processing' && (
                    <div className="py-12 flex flex-col items-center text-center animate-in fade-in duration-300">
                        <Loader2 className="animate-spin text-red-500 mb-4" size={48} />
                        <h3 className="text-lg font-bold text-neutral-800">{t.processing}</h3>
                        <p className="text-xs text-neutral-400 mt-2">Connecting to secure gateway...</p>
                    </div>
                )}

                {paymentStep === 'success' && (
                    <div className="py-12 flex flex-col items-center animate-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
                             <CheckCircle size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-neutral-800">{t.success}</h3>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default Matches;