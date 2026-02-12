
import React from 'react';
import { CarModel } from '../types';

interface HUDProps {
  score: number;
  highScore: number;
  dayMode: boolean;
  onToggleDay: () => void;
  isShielded: boolean;
  speedBoost: number;
  selectedModel: CarModel;
  shieldPickupId: number;
  boostPickupId: number;
}

const HUD: React.FC<HUDProps> = ({ 
  score, 
  highScore, 
  dayMode, 
  onToggleDay, 
  isShielded, 
  speedBoost, 
  selectedModel,
  shieldPickupId,
  boostPickupId
}) => {
  return (
    <div className="absolute top-0 left-0 w-full p-3 md:p-6 pointer-events-none z-10 font-orbitron text-white">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          {/* Score Display */}
          <div className="relative">
            <div className="text-2xl md:text-4xl font-bold tracking-tighter drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
              {score.toLocaleString()}
            </div>
            <div className="text-[10px] md:text-xs opacity-50 tracking-[0.2em] -mt-1">UNITS TRAVELLED</div>
          </div>

          {/* Record Display */}
          <div className="flex items-center gap-3 mt-1">
            <div className="flex flex-col">
              <span className="text-[8px] opacity-40 uppercase tracking-widest leading-none">Best</span>
              <span className="text-xs md:text-sm font-bold text-blue-400">{highScore.toLocaleString()}</span>
            </div>
            <div className="w-[1px] h-6 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[8px] opacity-40 uppercase tracking-widest leading-none">Chassis</span>
              <span className="text-xs md:text-sm font-bold text-yellow-500 truncate max-w-[80px] md:max-w-none">{selectedModel.name}</span>
            </div>
          </div>

          {/* Power-up Status Indicators */}
          <div className="flex flex-col gap-2 mt-4 w-32 md:w-48">
            {isShielded && (
              <div className="group">
                <div className="flex justify-between text-[8px] font-bold text-blue-400 mb-1 tracking-widest">
                  <span>DEFLECTOR SHIELD</span>
                  <span className="animate-pulse">ACTIVE</span>
                </div>
                <div className="h-1 bg-blue-900/50 rounded-full overflow-hidden border border-blue-500/30">
                  <div 
                    key={`shield-${shieldPickupId}`}
                    className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6] animate-progress" 
                    style={{animationDuration: '5s'}} 
                  />
                </div>
              </div>
            )}
            {speedBoost > 1 && (
              <div className="group">
                <div className="flex justify-between text-[8px] font-bold text-yellow-500 mb-1 tracking-widest">
                  <span>OVERDRIVE ENGINE</span>
                  <span className="animate-pulse">ENGAGED</span>
                </div>
                <div className="h-1 bg-yellow-900/50 rounded-full overflow-hidden border border-yellow-500/30">
                  <div 
                    key={`boost-${boostPickupId}`}
                    className="h-full bg-yellow-500 shadow-[0_0_10px_#f59e0b] animate-progress" 
                    style={{animationDuration: '5s'}} 
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Toggle Controls */}
        <div className="flex flex-col gap-2 pointer-events-auto">
          <button 
            onClick={onToggleDay} 
            className="p-2 md:p-3 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/30 transition-all active:scale-90 shadow-2xl"
            title="Toggle Visual Mode"
          >
            {dayMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-yellow-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>
        </div>
      </div>
      <style>{`
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-progress {
          animation: progress linear forwards;
        }
      `}</style>
    </div>
  );
};

export default HUD;
