
import React from 'react';

interface StartScreenProps {
  onEnterGarage: () => void;
  highScore: number;
}

const StartScreen: React.FC<StartScreenProps> = ({ onEnterGarage, highScore }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 font-orbitron text-white p-6 text-center overflow-y-auto">
      <div className="relative mb-8 md:mb-12 animate-in slide-in-from-top duration-700">
        <h1 className="text-5xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]">
          NITRO RUSH
        </h1>
        <p className="text-base md:text-3xl tracking-[0.3em] opacity-70 mt-1 md:mt-2">NEON HORIZON</p>
      </div>
      
      {highScore > 0 && (
        <div className="mb-8 md:mb-12 flex flex-col items-center animate-pulse">
          <span className="text-[8px] md:text-xs uppercase tracking-widest opacity-50 mb-1">Hall of Fame</span>
          <div className="text-xl md:text-3xl font-bold text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]">{highScore}</div>
        </div>
      )}

      <button 
        onClick={onEnterGarage}
        className="group relative px-10 md:px-16 py-4 md:py-5 bg-white text-black text-lg md:text-2xl font-bold rounded-sm hover:bg-red-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.3)] overflow-hidden"
      >
        <span className="relative z-10">ENTER GARAGE</span>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </button>

      <div className="mt-12 md:mt-20 max-w-lg mx-auto opacity-30 text-[8px] md:text-[10px] leading-relaxed tracking-widest uppercase px-6">
        Endless Procedure // High Octane // Neural Optimized // 20XX
      </div>
    </div>
  );
};

export default StartScreen;
