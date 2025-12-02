import React, { useState, useEffect } from 'react';
import { Translation, UserProfile, SearchFilters } from '../types';
import { Map as MapIcon, List, Check, MapPin, X, Navigation, Filter, User } from 'lucide-react';
import { HOBBIES } from '../constants';

interface SearchViewProps {
  t: Translation;
  profiles: UserProfile[];
  filters: SearchFilters;
  onUpdateFilters: (filters: SearchFilters) => void;
  onApply: () => void;
}

const SearchView: React.FC<SearchViewProps> = ({ t, profiles, filters, onUpdateFilters, onApply }) => {
  const [mode, setMode] = useState<'list' | 'map'>('list');
  const [selectedMapProfile, setSelectedMapProfile] = useState<UserProfile | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locationPermission, setLocationPermission] = useState<PermissionState | 'unknown'>('unknown');

  useEffect(() => {
    // Request location when component mounts
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // In a real app, we would convert lat/lng to our map's x/y coordinate system.
                // For this demo, we mock the user's location to be in "Downtown" area
                setUserLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setLocationPermission('granted');
            },
            (error) => {
                console.log("Location permission denied or error", error);
                setLocationPermission('denied');
            }
        );
    }
  }, []);

  const toggleHobby = (hobby: string) => {
    const current = filters.hobbies;
    const updated = current.includes(hobby)
      ? current.filter(h => h !== hobby)
      : [...current, hobby];
    onUpdateFilters({ ...filters, hobbies: updated });
  };

  const neighborhoods = ['Plateau', 'Mile End', 'Verdun', 'St-Henri', 'Downtown', 'Villeray', 'Griffintown', 'McGill Ghetto', 'Old Port'];

  const toggleNeighborhood = (n: string) => {
    const current = filters.neighborhoods;
    const updated = current.includes(n)
      ? current.filter(item => item !== n)
      : [...current, n];
    onUpdateFilters({ ...filters, neighborhoods: updated });
  };

  const clearFilters = () => {
    onUpdateFilters({
        ...filters,
        neighborhoods: [],
        hobbies: [],
        minBudget: 0,
        maxBudget: 3000
    });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Toggle Header */}
      <div className="px-6 py-4 bg-white border-b border-neutral-100 flex items-center justify-between z-20 relative shadow-sm">
        <h1 className="text-2xl font-bold">{t.search}</h1>
        <div className="flex bg-neutral-100 p-1 rounded-full">
          <button 
            onClick={() => setMode('list')}
            className={`flex items-center px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              mode === 'list' ? 'bg-white shadow-sm text-black' : 'text-neutral-500'
            }`}
          >
            <List size={14} className="mr-1.5" />
            {t.list}
          </button>
          <button 
            onClick={() => setMode('map')}
            className={`flex items-center px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              mode === 'map' ? 'bg-white shadow-sm text-black' : 'text-neutral-500'
            }`}
          >
            <MapIcon size={14} className="mr-1.5" />
            {t.map}
          </button>
        </div>
      </div>

      {mode === 'list' ? (
        <div className="flex-grow overflow-y-auto px-6 py-6 pb-24 space-y-8 no-scrollbar">
          {/* Budget Range */}
          <section>
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-semibold text-sm uppercase tracking-wide text-neutral-500">{t.budget}</h3>
               <span className="text-sm font-bold bg-neutral-100 px-2 py-1 rounded">${filters.maxBudget}</span>
            </div>
            <input 
              type="range" 
              min="500" 
              max="4000" 
              step="50"
              value={filters.maxBudget}
              onChange={(e) => onUpdateFilters({ ...filters, maxBudget: parseInt(e.target.value) })}
              className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between text-xs text-neutral-400 mt-2">
              <span>$500</span>
              <span>$4000+</span>
            </div>
          </section>

          {/* Neighborhoods */}
          <section>
            <h3 className="font-semibold text-sm uppercase tracking-wide text-neutral-500 mb-4">{t.location}</h3>
            <div className="flex flex-wrap gap-2">
              {neighborhoods.map(hood => {
                const isSelected = filters.neighborhoods.includes(hood);
                return (
                  <button
                    key={hood}
                    onClick={() => toggleNeighborhood(hood)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                      isSelected 
                        ? 'bg-black text-white border-black shadow-md transform scale-105' 
                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    {hood}
                    {isSelected && <Check size={12} className="inline ml-1.5" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Hobbies / Attributes */}
          <section>
             <h3 className="font-semibold text-sm uppercase tracking-wide text-neutral-500 mb-4">{t.hobbies}</h3>
             <div className="flex flex-wrap gap-2">
                {HOBBIES.map(hobby => {
                    const isSelected = filters.hobbies.includes(hobby);
                    return (
                        <button
                            key={hobby}
                            onClick={() => toggleHobby(hobby)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                                isSelected
                                ? 'bg-neutral-900 text-white border-neutral-900'
                                : 'bg-neutral-50 text-neutral-600 border-transparent hover:bg-neutral-100'
                            }`}
                        >
                            {hobby}
                        </button>
                    )
                })}
             </div>
          </section>

          {/* Action Buttons */}
          <div className="pt-4 space-y-3">
             <button 
                onClick={onApply}
                className="w-full bg-black text-white font-bold py-4 rounded-xl shadow-lg hover:bg-neutral-800 transition-transform active:scale-95"
             >
                {t.applyFilters}
             </button>
             
             {(filters.neighborhoods.length > 0 || filters.maxBudget < 3000 || filters.hobbies.length > 0) && (
                 <button 
                    onClick={clearFilters}
                    className="w-full text-neutral-400 text-sm font-medium py-2 hover:text-red-500 transition-colors"
                 >
                    Clear All
                 </button>
             )}
          </div>
        </div>
      ) : (
        // MAP VIEW
        <div className="relative flex-grow bg-[#A8DADC] overflow-hidden">
            
            {/* Abstract Map Background (Montreal Island Shape) */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Water Background is CSS bg color */}
                    
                    {/* Island Shape (Abstract) */}
                    <path 
                        d="M -10 40 C 10 30, 30 20, 50 15 C 70 10, 90 20, 110 30 L 110 80 C 90 90, 60 95, 40 85 C 20 75, 0 60, -10 40 Z" 
                        fill="#F1FAEE" 
                        stroke="#E1E1E1"
                        strokeWidth="0.5"
                    />
                    
                    {/* Mount Royal (Green area) */}
                    <path 
                        d="M 45 45 C 48 40, 52 40, 55 45 C 58 50, 52 55, 48 55 C 44 55, 42 50, 45 45 Z" 
                        fill="#D8F3DC"
                        opacity="0.8"
                    />

                    {/* Major Road Arteries (Abstract) */}
                    <path d="M 50 15 L 45 85" stroke="#E5E5E5" strokeWidth="0.5" fill="none" /> {/* St-Laurent ish */}
                    <path d="M 10 60 L 90 30" stroke="#E5E5E5" strokeWidth="0.5" fill="none" /> {/* Sherbrooke ish */}
                </svg>
            </div>

            {/* Neighborhood Labels (Static for context) */}
            <div className="absolute top-[35%] left-[55%] text-[8px] font-bold text-neutral-400 tracking-wider pointer-events-none">PLATEAU</div>
            <div className="absolute top-[55%] left-[48%] text-[8px] font-bold text-neutral-400 tracking-wider pointer-events-none">DOWNTOWN</div>
            <div className="absolute top-[25%] left-[60%] text-[8px] font-bold text-neutral-400 tracking-wider pointer-events-none">VILLERAY</div>
            <div className="absolute top-[65%] left-[25%] text-[8px] font-bold text-neutral-400 tracking-wider pointer-events-none">ST-HENRI</div>

            {/* User Location Pin (Mocked) */}
            {userLocation && (
                <div 
                    className="absolute z-10 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-md animate-pulse"
                    style={{ top: '55%', left: '48%' }} // Mock Downtown location
                >
                </div>
            )}

            {/* Profile Pins */}
            {profiles.map(profile => {
                const isSelected = selectedMapProfile?.id === profile.id;
                
                // If coordinates missing, skip (or default)
                if (!profile.coordinates) return null;

                return (
                    <button
                        key={profile.id}
                        onClick={() => setSelectedMapProfile(profile)}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                            isSelected ? 'z-30 scale-125' : 'z-20 scale-100 hover:scale-110'
                        }`}
                        style={{ 
                            left: `${profile.coordinates.x}%`, 
                            top: `${profile.coordinates.y}%` 
                        }}
                    >
                        <div className={`relative rounded-full p-0.5 ${isSelected ? 'bg-black shadow-xl' : 'bg-white shadow-md'}`}>
                            <img 
                                src={profile.images[0]} 
                                alt={profile.name} 
                                className="w-8 h-8 rounded-full object-cover"
                            />
                            {/* Price Tag Bubble */}
                            {!isSelected && (
                                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-1.5 py-0.5 rounded-full text-[8px] font-bold shadow-sm border border-neutral-100 whitespace-nowrap">
                                    ${profile.budget}
                                </div>
                            )}
                        </div>
                        {/* Pin Triangle */}
                        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] ${isSelected ? 'border-t-black' : 'border-t-white'}`}></div>
                    </button>
                );
            })}

            {/* Floating Filter Chips (Over Map) */}
            <div className="absolute top-4 left-0 right-0 px-4 flex gap-2 overflow-x-auto no-scrollbar z-20">
                {neighborhoods.slice(0, 5).map(n => (
                    <button 
                        key={n}
                        onClick={() => toggleNeighborhood(n)}
                        className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold shadow-sm backdrop-blur-md transition-colors ${
                            filters.neighborhoods.includes(n) 
                                ? 'bg-black/80 text-white' 
                                : 'bg-white/90 text-neutral-700'
                        }`}
                    >
                        {n}
                    </button>
                ))}
            </div>

            {/* Location Permission Button */}
            {locationPermission === 'denied' && (
                <button className="absolute top-16 right-4 bg-white/90 p-2 rounded-full shadow-md text-red-500 z-20">
                    <Navigation size={16} className="opacity-50" />
                </button>
            )}

            {/* Selected Profile Card (Bottom Overlay) */}
            {selectedMapProfile && (
                <div className="absolute bottom-24 left-4 right-4 bg-white rounded-2xl p-4 shadow-2xl z-40 animate-in slide-in-from-bottom-4 duration-300">
                    <button 
                        onClick={() => setSelectedMapProfile(null)}
                        className="absolute top-2 right-2 p-1 text-neutral-400 hover:text-black"
                    >
                        <X size={16} />
                    </button>
                    <div className="flex items-start">
                        <img 
                            src={selectedMapProfile.images[0]} 
                            className="w-16 h-16 rounded-xl object-cover"
                            alt={selectedMapProfile.name}
                        />
                        <div className="ml-3 flex-grow">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-lg">{selectedMapProfile.name}, {selectedMapProfile.age}</h3>
                                <span className="font-bold text-green-600 text-sm">${selectedMapProfile.budget}</span>
                            </div>
                            <div className="flex items-center text-xs text-neutral-500 mb-1">
                                <MapPin size={12} className="mr-1" />
                                {selectedMapProfile.neighborhoods[0]}
                            </div>
                            <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                                {selectedMapProfile.bio}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default SearchView;