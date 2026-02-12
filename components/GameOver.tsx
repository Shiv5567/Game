
import React from 'react';

interface GameOverProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onGarage: () => void;
  onMenu: () => void;
  tip?: string;
}

const GameOver: React.FC<GameOverProps> = ({ score, highScore, onRestart, onGarage, onMenu, tip }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 z-30 font-orbitron text-white p-6 text-center animate-in fade-in zoom-in duration-700 overflow-hidden">
      {/* Background Glitch Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-[2px] bg-red-500 animate-pulse shadow-[0_0_20px_#ef4444]" />
        <div className="absolute top-3/4 left-0 w-full h-[1px] bg-blue-500 animate-pulse delay-500 shadow-[0_0_10px_#3b82f6]" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-2xl w-full">
        <header className="mb-4">
          <h2 className="text-[10px] md:text-sm tracking-[0.8em] mb-4 opacity-40 uppercase font-black">Link Connection: TERMINATED</h2>
          <h3 className="text-4xl md:text-7xl font-black italic tracking-tighter text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.8)] animate-glitch-text">
            SYSTEM CRASH
          </h3>
        </header>
        
        <div className="my-6 md:my-10 relative group">
          <div className="absolute -inset-10 bg-red-600/10 blur-[60px] rounded-full group-hover:bg-red-600/20 transition-all duration-1000" />
          <div className="text-[10px] md:text-xs opacity-50 mb-2 uppercase tracking-[0.4em] font-bold">Accumulated Units</div>
          <div className="text-6xl md:text-9xl font-black tabular-nums tracking-tighter relative">
            <span className="relative z-10">{score.toLocaleString()}</span>
            {/* Glitch clones */}
            <span className="absolute top-0 left-0 text-blue-500/30 -translate-x-1 animate-glitch-1 opacity-50 z-0">{score.toLocaleString()}</span>
            <span className="absolute top-0 left-0 text-red-500/30 translate-x-1 animate-glitch-2 opacity-50 z-0">{score.toLocaleString()}</span>
          </div>
          
          {score >= highScore && score > 0 && (
            <div className="mt-4 inline-block px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/50 text-yellow-500 text-[8px] md:text-[10px] font-black tracking-[0.4em] rounded-full animate-bounce shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              PREVIOUS RECORD SURPASSED
            </div>
          )}
        </div>
        
        <div className="mb-6 md:mb-10 w-full max-w-md relative">
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-white/20" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-white/20" />
          <div className="p-4 md:p-6 bg-white/5 border border-white/10 backdrop-blur-md rounded-sm">
            <div className="text-[8px] md:text-[10px] uppercase opacity-30 mb-2 tracking-[0.3em] font-bold">Neural Uplink Message</div>
            <div className="italic text-xs md:text-base text-blue-200 font-medium leading-relaxed">
              {tip ? `"${tip}"` : "Re-establishing connection..."}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-sm shrink-0 relative">
          <button 
            onClick={onRestart}
            className="group relative w-full px-10 py-4 bg-white text-black text-xs font-black rounded-sm overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl"
          >
            <div className="absolute inset-0 bg-red-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors uppercase tracking-[0.3em]">Quick Reload</span>
          </button>
          
          <div className="flex gap-2">
            <button 
              onClick={onGarage}
              className="flex-1 px-4 py-4 border border-white/20 text-white text-[10px] font-black rounded-sm hover:bg-white/10 hover:border-white/40 transition-all hover:scale-105 active:scale-95 uppercase tracking-[0.2em]"
            >
              Garage
            </button>
            <button 
              onClick={onMenu}
              className="flex-1 px-4 py-4 border border-white/20 text-white text-[10px] font-black rounded-sm hover:bg-white/10 hover:border-white/40 transition-all hover:scale-105 active:scale-95 uppercase tracking-[0.2em]"
            >
              Main Menu
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes glitch-text {
          0% { transform: skew(0deg); }
          20% { transform: skew(3deg); }
          21% { transform: skew(-2deg); }
          50% { transform: skew(0deg); }
          80% { transform: skew(-5deg); }
          81% { transform: skew(2deg); }
          100% { transform: skew(0deg); }
        }
        @keyframes glitch-1 {
          0% { clip-path: inset(10% 0 30% 0); }
          20% { clip-path: inset(40% 0 10% 0); }
          40% { clip-path: inset(20% 0 50% 0); }
          60% { clip-path: inset(50% 0 20% 0); }
          80% { clip-path: inset(30% 0 40% 0); }
          100% { clip-path: inset(10% 0 30% 0); }
        }
        .animate-glitch-text { animation: glitch-text 3s infinite; }
        .animate-glitch-1 { animation: glitch-1 2s infinite linear alternate-reverse; }
        .animate-glitch-2 { animation: glitch-1 2.5s infinite linear alternate; }
      `}</style>
    </div>
  );
};

export default GameOver;
