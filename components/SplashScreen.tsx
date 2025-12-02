import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [draw, setDraw] = useState(false);

  useEffect(() => {
    // Start drawing animation shortly after mount
    setTimeout(() => setDraw(true), 100);

    // Sequence timing
    const totalDuration = 3500; // Total animation time
    
    // Fade out and unmount
    setTimeout(() => {
      setIsVisible(false);
      setTimeout(onFinish, 700); // Wait for CSS transition fade out
    }, totalDuration);
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative flex flex-col items-center">
            {/* Logo Container */}
            <div className="w-32 h-32 relative mb-8">
                <svg width="100%" height="100%" viewBox="0 0 100 100" className="overflow-visible">
                    {/* The "Haven" H/House Shape Animation */}
                    
                    {/* Left vertical */}
                    <path 
                        d="M30 90 V 40" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="5" 
                        strokeLinecap="round"
                        className={`transition-all duration-700 ease-out`}
                        style={{ 
                            strokeDasharray: 60, 
                            strokeDashoffset: draw ? 0 : 60,
                            transitionDelay: '100ms'
                        }}
                    />
                    {/* Roof Left */}
                    <path 
                        d="M30 40 L 50 15" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="5" 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-all duration-500 ease-out`}
                        style={{ 
                            strokeDasharray: 40, 
                            strokeDashoffset: draw ? 0 : 40,
                            transitionDelay: '700ms'
                        }}
                    />
                    {/* Roof Right */}
                    <path 
                        d="M50 15 L 70 40" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="5" 
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-all duration-500 ease-out`}
                        style={{ 
                            strokeDasharray: 40, 
                            strokeDashoffset: draw ? 0 : 40,
                            transitionDelay: '1100ms'
                        }}
                    />
                     {/* Right vertical */}
                    <path 
                        d="M70 40 V 90" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="5" 
                        strokeLinecap="round"
                        className={`transition-all duration-700 ease-out`}
                        style={{ 
                            strokeDasharray: 60, 
                            strokeDashoffset: draw ? 0 : 60,
                            transitionDelay: '1500ms'
                        }}
                    />
                     {/* Crossbar (H) */}
                    <path 
                        d="M30 55 H 70" 
                        fill="none" 
                        stroke="black" 
                        strokeWidth="5" 
                        strokeLinecap="round"
                        className={`transition-all duration-700 ease-out`}
                        style={{ 
                            strokeDasharray: 40, 
                            strokeDashoffset: draw ? 0 : 40,
                            transitionDelay: '2100ms'
                        }}
                    />
                </svg>
            </div>

            {/* Text Reveal */}
            <div className="overflow-hidden h-16 flex items-center">
                <h1 
                    className={`text-5xl font-bold tracking-[0.25em] text-black transform transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${draw ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                    style={{ transitionDelay: '2300ms' }}
                >
                    HAVEN
                </h1>
            </div>
            
            <p 
                className={`text-xs text-neutral-400 mt-2 tracking-widest uppercase transition-opacity duration-1000 ${draw ? 'opacity-100' : 'opacity-0'}`}
                style={{ transitionDelay: '2800ms' }}
            >
                Montreal
            </p>
        </div>
    </div>
  );
};

export default SplashScreen;