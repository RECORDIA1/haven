import React, { useState, useRef, useEffect } from 'react';
import { X, Heart, Star, MapPin, DollarSign, Info, RotateCcw } from 'lucide-react';
import { UserProfile, Translation } from '../types';

interface SwipeDeckProps {
  profiles: UserProfile[];
  t: Translation;
  onMatch: (profile: UserProfile) => void;
}

const SwipeDeck: React.FC<SwipeDeckProps> = ({ profiles, t, onMatch }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0); // Track Y for slight tilt

  const cardRef = useRef<HTMLDivElement>(null);
  const startPos = useRef({ x: 0, y: 0 });

  const currentProfile = profiles[currentIndex];
  const nextProfile = profiles[currentIndex + 1];

  // Calculations for transforms
  // Rotate slightly more aggressively and pivot from a specific point
  const rotation = dragX * 0.05; 
  const opacityNope = Math.max(0, Math.min(1, (dragX * -1) / 100)); // Opacity for Nope stamp
  const opacityLike = Math.max(0, Math.min(1, dragX / 100)); // Opacity for Like stamp

  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    startPos.current = { x: clientX, y: clientY };
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    const deltaX = clientX - startPos.current.x;
    const deltaY = clientY - startPos.current.y;
    setDragX(deltaX);
    setDragY(deltaY);
  };

  const handleEnd = () => {
    setIsDragging(false);
    
    // Threshold to trigger swipe
    const threshold = 100;

    if (dragX > threshold) {
      // Swiped Right
      completeSwipe('right');
    } else if (dragX < -threshold) {
      // Swiped Left
      completeSwipe('left');
    } else {
      // Reset
      setDragX(0);
      setDragY(0);
    }
  };

  const completeSwipe = (direction: 'left' | 'right') => {
    // Animate off screen
    const endX = direction === 'right' ? window.innerWidth * 1.5 : -window.innerWidth * 1.5;
    const endRotation = direction === 'right' ? 20 : -20;
    
    setDragX(endX);
    
    if (direction === 'right') {
      onMatch(currentProfile);
    }

    // Wait for animation then reset for next card
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setDragX(0);
      setDragY(0);
    }, 300);
  };

  // Mouse Events
  const onMouseDown = (e: React.MouseEvent) => handleStart(e.clientX, e.clientY);
  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX, e.clientY);
  const onMouseUp = () => handleEnd();
  const onMouseLeave = () => { if(isDragging) handleEnd(); };

  // Touch Events
  const onTouchStart = (e: React.TouchEvent) => handleStart(e.touches[0].clientX, e.touches[0].clientY);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
  const onTouchEnd = () => handleEnd();

  // Button handlers
  const handleButtonSwipe = (direction: 'left' | 'right') => {
      completeSwipe(direction);
  };

  if (!currentProfile) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center px-8 bg-neutral-50 animate-in fade-in">
        <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 animate-pulse">
            <div className="relative">
                <img 
                    src={profiles[0]?.images[0] || ""} 
                    className="w-16 h-16 rounded-full opacity-50 blur-sm object-cover"
                />
            </div>
        </div>
        <h3 className="text-xl font-bold text-neutral-800 mb-2">That's everyone!</h3>
        <p className="text-neutral-500 text-sm max-w-[200px] mx-auto">
            You've seen all potential roommates in your area.
        </p>
        <button 
            onClick={() => setCurrentIndex(0)} 
            className="mt-8 px-6 py-3 bg-black text-white rounded-full text-sm font-semibold shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
        >
            <RotateCcw size={16} /> Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full max-w-md mx-auto flex flex-col pt-2 pb-24 overflow-hidden">
        {/* Card Stack Container */}
        <div className="relative flex-grow mx-2 mt-2 perspective-1000">
            
            {/* Background Card (Next Profile) */}
            {nextProfile && (
                <div className="absolute inset-0 bg-white rounded-3xl shadow-md border border-neutral-200 transform scale-[0.95] translate-y-2 origin-bottom transition-transform duration-300">
                     <img 
                        src={nextProfile.images[0]} 
                        className="w-full h-full object-cover rounded-3xl opacity-100"
                    />
                     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 rounded-3xl"></div>
                </div>
            )}

            {/* Foreground Card (Current Profile) */}
            <div 
                ref={cardRef}
                className="absolute inset-0 bg-white rounded-3xl shadow-xl overflow-hidden cursor-grab active:cursor-grabbing border border-neutral-100 origin-bottom"
                style={{
                    transform: `translateX(${dragX}px) translateY(${dragY * 0.5}px) rotate(${rotation}deg)`,
                    transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Spring-like return
                }}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseLeave}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                {/* Image */}
                <div className="absolute inset-0 select-none pointer-events-none">
                    <img 
                        src={currentProfile.images[0]} 
                        alt={currentProfile.name} 
                        className="w-full h-full object-cover pointer-events-none"
                        draggable="false"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
                </div>

                {/* LIKE / NOPE Stamps */}
                <div 
                    className="absolute top-8 left-8 border-4 border-green-500 text-green-500 rounded-lg px-4 py-1 text-4xl font-bold uppercase tracking-widest transform -rotate-12 z-20 pointer-events-none transition-opacity"
                    style={{ opacity: opacityLike }}
                >
                    Like
                </div>
                <div 
                    className="absolute top-8 right-8 border-4 border-red-500 text-red-500 rounded-lg px-4 py-1 text-4xl font-bold uppercase tracking-widest transform rotate-12 z-20 pointer-events-none transition-opacity"
                    style={{ opacity: opacityNope }}
                >
                    Nope
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white pointer-events-none select-none">
                    <div className="flex items-end justify-between mb-2">
                        <h2 className="text-4xl font-bold drop-shadow-md">
                            {currentProfile.name} 
                            <span className="text-2xl font-normal ml-2">{currentProfile.age > 0 ? currentProfile.age : ''}</span>
                        </h2>
                    </div>

                    <div className="flex items-center text-sm font-medium opacity-100 mb-3 drop-shadow-md">
                        <MapPin size={16} className="mr-1" />
                        {currentProfile.neighborhoods.join(', ')}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        <div className="flex items-center bg-green-500/20 backdrop-blur-md px-3 py-1 rounded-full border border-green-400/30">
                            <DollarSign size={14} className="mr-1 text-green-300" />
                            <span className="font-semibold text-green-100">{currentProfile.budget}</span>
                        </div>
                        {currentProfile.attributes.map((attr, i) => (
                            <span key={i} className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                {attr}
                            </span>
                        ))}
                    </div>

                    <p className="text-sm opacity-90 line-clamp-3 mb-2 leading-relaxed drop-shadow-md">
                        {currentProfile.bio}
                    </p>
                    
                    <div className="h-10"></div> {/* Spacer for buttons */}
                </div>
            </div>
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 z-10 px-4">
            <button 
                onClick={() => handleButtonSwipe('left')}
                className="w-16 h-16 rounded-full bg-white shadow-xl border border-neutral-100 flex items-center justify-center text-red-500 hover:bg-red-50 hover:scale-110 transition-all duration-200 group"
            >
                <X size={32} className="group-hover:scale-110 transition-transform" />
            </button>
            
            <button 
                className="w-12 h-12 rounded-full bg-white shadow-lg border border-neutral-100 flex items-center justify-center text-blue-400 hover:text-blue-500 hover:scale-110 transition-all duration-200"
            >
                <Star size={20} fill="currentColor" className="text-blue-400" />
            </button>

            <button 
                onClick={() => handleButtonSwipe('right')}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-green-500 shadow-xl text-white flex items-center justify-center hover:scale-110 transition-all duration-200 group"
            >
                <Heart size={32} fill="currentColor" className="text-white group-hover:scale-110 transition-transform" />
            </button>
        </div>
    </div>
  );
};

export default SwipeDeck;