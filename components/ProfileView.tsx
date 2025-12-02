import React, { useState, useRef } from 'react';
import { UserProfile, Translation, Transaction } from '../types';
import { Sparkles, Save, LogOut, Camera, Upload, CreditCard, Calendar, Clock, AlertCircle, Loader2, Settings, ChevronRight, Bell, Shield, Globe } from 'lucide-react';
import { optimizeBio } from '../services/geminiService';
import { fileToBase64 } from '../services/storage';

interface ProfileViewProps {
  user: UserProfile;
  transactions: Transaction[];
  t: Translation;
  lang: 'en' | 'fr';
  onUpdate: (u: UserProfile) => void;
  onLogout: () => void;
  onCancelSubscription: () => Promise<void>;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, transactions, t, lang, onUpdate, onLogout, onCancelSubscription }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(user.bio);
  const [loadingAi, setLoadingAi] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAiPolish = async () => {
    if (!bio) return;
    setLoadingAi(true);
    const optimized = await optimizeBio(bio, lang);
    setBio(optimized);
    setLoadingAi(false);
  };

  const handleSave = () => {
    onUpdate({ ...user, bio });
    setIsEditing(false);
  };

  const handleImageClick = () => {
    if (isEditing) {
        fileInputRef.current?.click();
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        try {
            const base64 = await fileToBase64(file);
            onUpdate({ ...user, images: [base64, ...user.images.slice(1)] });
        } catch (e) {
            console.error("Image upload failed", e);
        }
    }
  };

  const handleCancelClick = async () => {
    if (confirm("Are you sure you want to cancel your subscription? You will maintain access until the end of the billing period.")) {
        setCancelling(true);
        await onCancelSubscription();
        setCancelling(false);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  // Settings Modal Component
  const SettingsModal = () => (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
        <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
            <div className="p-4 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
                <h2 className="font-bold text-lg">{t.settings}</h2>
                <button onClick={() => setShowSettings(false)} className="p-2 text-neutral-500 hover:text-black">Done</button>
            </div>
            
            <div className="p-4 space-y-4">
                <div className="space-y-1">
                    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                        <div className="flex items-center text-sm font-medium">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                                <Bell size={16} />
                            </div>
                            {t.notifications}
                        </div>
                        <ChevronRight size={16} className="text-neutral-400" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                        <div className="flex items-center text-sm font-medium">
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">
                                <Shield size={16} />
                            </div>
                            {t.privacy}
                        </div>
                        <ChevronRight size={16} className="text-neutral-400" />
                    </button>
                     <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                        <div className="flex items-center text-sm font-medium">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-3">
                                <Globe size={16} />
                            </div>
                            Language ({lang.toUpperCase()})
                        </div>
                        <ChevronRight size={16} className="text-neutral-400" />
                    </button>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                    <button 
                        onClick={onLogout}
                        className="w-full flex items-center justify-center p-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 rounded-xl"
                    >
                        <LogOut size={16} className="mr-2" />
                        Log Out
                    </button>
                    <button className="w-full p-3 text-xs font-medium text-red-500 hover:bg-red-50 rounded-xl mt-1">
                        {t.deleteAccount}
                    </button>
                </div>
            </div>
            <div className="bg-neutral-50 p-3 text-center text-[10px] text-neutral-400">
                Haven App v1.2.0 • Build 204
            </div>
        </div>
    </div>
  );

  return (
    <div className="p-6 pb-24 max-w-md mx-auto relative">
      <div className="flex justify-between items-center mb-8">
         <h1 className="text-2xl font-bold">{t.profile}</h1>
         <button 
            onClick={() => setShowSettings(true)}
            className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-black hover:text-white transition-colors"
         >
            <Settings size={20} />
         </button>
      </div>

      {showSettings && <SettingsModal />}

      <div className="flex flex-col items-center mb-8">
        <div 
            className="relative group cursor-pointer" 
            onClick={handleImageClick}
        >
            <div className="w-24 h-24 rounded-full bg-neutral-200 mb-4 overflow-hidden shadow-md border-4 border-white">
                {user.images[0] ? (
                     <img src={user.images[0]} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-white text-2xl font-bold">
                        {user.name.charAt(0)}
                    </div>
                )}
            </div>
            {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-white" size={24} />
                </div>
            )}
            {isEditing && (
                <div className="absolute bottom-4 right-0 bg-black text-white p-1.5 rounded-full border-2 border-white shadow-sm z-10">
                     <Upload size={12} />
                </div>
            )}
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
            />
        </div>

        {isEditing && <p className="text-[10px] text-neutral-400 -mt-2 mb-2">{t.uploadPhoto}</p>}

        <h2 className="text-xl font-semibold">{user.name}, {user.age}</h2>
        <div className="flex gap-2 mt-2">
            {user.neighborhoods.map(n => (
                <span key={n} className="text-xs bg-neutral-100 text-neutral-600 px-2 py-1 rounded">{n}</span>
            ))}
        </div>
      </div>

      <div className="space-y-6">
        {/* Bio Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-100">
            <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-neutral-900">{t.myBio}</label>
                {isEditing ? (
                     <button 
                        onClick={handleAiPolish}
                        disabled={loadingAi}
                        className="text-xs flex items-center text-purple-600 hover:text-purple-700 font-medium"
                    >
                        <Sparkles size={12} className={`mr-1 ${loadingAi ? 'animate-spin' : ''}`} />
                        {loadingAi ? 'Thinking...' : t.aiPolish}
                    </button>
                ) : (
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="text-xs text-neutral-400 hover:text-black font-medium"
                    >
                        {t.editProfile}
                    </button>
                )}
            </div>
            
            {isEditing ? (
                <textarea 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full text-sm text-neutral-600 leading-relaxed p-2 bg-neutral-50 rounded-lg focus:outline-none focus:ring-1 focus:ring-black min-h-[120px]"
                    placeholder={t.bioPlaceholder}
                />
            ) : (
                <p className="text-sm text-neutral-600 leading-relaxed">
                    {user.bio}
                </p>
            )}
        </div>

        {isEditing && (
            <button 
                onClick={handleSave}
                className="w-full bg-black text-white font-medium py-3 rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center"
            >
                <Save size={16} className="mr-2" />
                {t.save}
            </button>
        )}

        {/* Membership Section */}
        {user.isSubscribed && (
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-700 rounded-2xl p-5 shadow-lg text-white">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="font-bold flex items-center">
                            <Sparkles size={16} className="mr-2 text-yellow-300" />
                            {t.membership}
                        </h3>
                        <p className="text-xs text-neutral-300 mt-1 uppercase tracking-wider">{t.premium}</p>
                    </div>
                    <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">
                        {t.active}
                    </div>
                </div>

                <div className="flex items-center text-sm mb-6 opacity-90">
                    <Calendar size={16} className="mr-2" />
                    <span>
                        {user.autoRenew ? t.renewsOn : t.expiresOn} {formatDate(user.subscriptionExpiryDate)}
                    </span>
                </div>

                {user.autoRenew && (
                    <button 
                        onClick={handleCancelClick}
                        disabled={cancelling}
                        className="w-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium py-2 rounded-lg transition-colors border border-white/10 flex items-center justify-center"
                    >
                        {cancelling && <Loader2 size={12} className="animate-spin mr-2" />}
                        {t.cancelSubscription}
                    </button>
                )}
                {!user.autoRenew && (
                    <div className="flex items-center justify-center text-xs text-white/60 bg-black/20 py-2 rounded-lg">
                        <AlertCircle size={12} className="mr-2" />
                        Subscription cancelled
                    </div>
                )}
            </div>
        )}

        {/* Payment History */}
        <div className="pt-2">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3 ml-1">{t.paymentHistory}</h3>
            {transactions.length === 0 ? (
                <div className="bg-neutral-50 rounded-2xl p-6 text-center text-neutral-400 text-sm">
                    {t.noTransactions}
                </div>
            ) : (
                <div className="space-y-3">
                    {transactions.map(tx => (
                        <div key={tx.id} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm">
                            <div className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'subscription' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
                                    {tx.type === 'subscription' ? <Sparkles size={18} /> : <CreditCard size={18} />}
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-medium">{tx.type === 'subscription' ? t.premium : t.oneTime}</p>
                                    <p className="text-[10px] text-neutral-400 flex items-center">
                                        <Clock size={10} className="mr-1" />
                                        {new Date(tx.date).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <div className="font-semibold text-sm">
                                ${tx.amount.toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;