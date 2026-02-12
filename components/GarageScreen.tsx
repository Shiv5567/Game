
import React from 'react';
import { CarModel } from '../types';
import { CAR_MODELS } from '../constants';

interface GarageScreenProps {
  highScore: number;
  selectedModel: CarModel;
  onSelectModel: (model: CarModel) => void;
  customColor: string;
  onSetColor: (color: string) => void;
  onBack: () => void;
  onStart: () => void;
}

const COLOR_PRESETS = [
  '#ef4444', '#3b82f6', '#22c55e', '#f59e0b',
  '#a855f7', '#ec4899', '#ffffff', '#06b6d4',
];

const GarageScreen: React.FC<GarageScreenProps> = ({ 
  highScore, 
  selectedModel, 
  onSelectModel, 
  customColor, 
  onSetColor, 
  onBack, 
  onStart 
}) => {

  const StatBar = ({ label, value, color }: { label: string, value: number, color: string }) => (
    <div className="mb-4 group">
      <div className="flex justify-between text-[10px] mb-1.5 uppercase tracking-widest font-bold">
        <span className="opacity-50 group-hover:opacity-100 transition-opacity">{label}</span>
        <span style={{ color }}>{(value * 100).toFixed(0)}</span>
      </div>
      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/5">
        <div 
          className="h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px] relative overflow-hidden" 
          style={{ 
            width: `${Math.min(100, (value / 1.6) * 100)}%`, 
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}66`
          }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-slate-950 z-20 font-orbitron text-white overflow-hidden">
      {/* Dynamic Background Noise/Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      {/* Header */}
      <header className="px-6 py-4 md:py-8 flex justify-between items-center bg-black/80 backdrop-blur-2xl border-b border-white/5 relative z-10">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="group flex items-center gap-2 text-[10px] font-bold tracking-widest opacity-60 hover:opacity-100 transition-all">
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            EXIT TO MENU
          </button>
          <div className="hidden md:block w-[1px] h-8 bg-white/10" />
          <div className="text-xl md:text-2xl font-black tracking-tighter italic">
            MODIFICATION <span className="text-blue-500">BAY</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-[10px] opacity-40 uppercase tracking-widest font-bold">Account Balance</div>
          <div className="text-sm md:text-xl font-bold text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.3)]">{highScore.toLocaleString()} UNITS</div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden relative">
        {/* Chassis Selector Section */}
        <aside className="w-full md:w-96 bg-black/40 border-b md:border-b-0 md:border-r border-white/5 p-6 flex flex-col shrink-0">
          <h2 className="text-[10px] font-black tracking-[0.3em] opacity-30 mb-6 uppercase">System Database // Chassis</h2>
          <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-y-auto pb-4 md:pb-0 scrollbar-hide pr-2">
            {CAR_MODELS.map(model => {
              const isLocked = highScore < model.unlockedAt;
              const isSelected = selectedModel.id === model.id;
              return (
                <button
                  key={model.id}
                  disabled={isLocked}
                  onClick={() => onSelectModel(model)}
                  className={`relative flex-shrink-0 w-64 md:w-full p-4 md:p-5 rounded-sm border transition-all duration-300 group ${
                    isLocked ? 'opacity-20 grayscale border-white/5 bg-transparent cursor-not-allowed' :
                    isSelected ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="text-sm md:text-lg font-black tracking-tighter truncate leading-tight group-hover:text-blue-400 transition-colors">
                      {model.name}
                    </div>
                    {isLocked ? (
                      <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                    ) : isSelected && (
                      <div className="text-[8px] px-1.5 py-0.5 bg-blue-500 text-white font-bold tracking-widest rounded-sm">ACTIVE</div>
                    )}
                  </div>
                  <div className="text-[9px] md:text-[10px] opacity-60 line-clamp-2 leading-relaxed">
                    {isLocked ? `REQUIRED CLEARANCE: ${model.unlockedAt} UNITS` : model.description}
                  </div>
                  {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_10px_#3b82f6]" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Hyper-Visual Preview Center */}
        <main className="flex-1 min-h-[400px] md:min-h-0 relative flex flex-col items-center justify-center p-8 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_70%)]">
           {/* Grid Floor */}
           <div className="absolute bottom-0 w-full h-1/2 opacity-20 [perspective:1000px]">
              <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [transform:rotateX(60deg)] origin-bottom" />
           </div>

           {/* Holographic Scanner Overlay */}
           <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="w-full h-2 bg-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.4)] absolute top-0 animate-scan" />
           </div>
           
           {/* The Vehicle Preview */}
           <div className="relative group perspective-1000">
              {/* Ground Glow */}
              <div 
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 md:w-80 h-12 md:h-16 blur-[60px] rounded-full transition-colors duration-500 opacity-60"
                style={{ backgroundColor: customColor }}
              />
              
              <div className="relative transform scale-[2] md:scale-[3.5] animate-hover-float transition-all duration-1000">
                 <div 
                   className="w-10 h-16 shadow-2xl transition-all duration-500"
                   style={{ 
                     backgroundColor: customColor, 
                     clipPath: getClipPath(selectedModel.shape, selectedModel.id),
                     filter: `drop-shadow(0 0 15px ${customColor}44)`
                   }}
                 >
                   <div className="absolute top-2 left-1 right-1 h-3 bg-white/20" />
                   <div className="absolute bottom-2 left-1 right-1 h-1.5 bg-black/40" />
                   {/* Reflection detail */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
                 </div>
                 {/* Shadow */}
                 <div className="absolute -bottom-4 -left-2 -right-2 h-2 bg-black/50 blur-md rounded-full transform scale-x-75" />
              </div>
           </div>

           {/* Chassis Meta Data Overlay */}
           <div className="absolute bottom-12 md:bottom-24 text-center z-10">
              <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-[8px] font-black tracking-[0.4em] mb-4 text-blue-400">CHASSIS_AUTH: OK</div>
              <h3 className="text-3xl md:text-6xl font-black tracking-tighter mb-2 italic drop-shadow-2xl">
                {selectedModel.name}
              </h3>
              <p className="text-[10px] md:text-xs opacity-50 max-w-[240px] md:max-w-md tracking-widest uppercase">
                {selectedModel.description}
              </p>
           </div>
        </main>

        {/* Customization & Launch Console */}
        <aside className="w-full md:w-96 bg-black/40 border-t md:border-t-0 md:border-l border-white/5 p-8 flex flex-col gap-10">
          <div>
            <h2 className="text-[10px] font-black tracking-[0.3em] opacity-30 mb-8 uppercase">Spec Verification</h2>
            <StatBar label="Terminal Velocity" value={selectedModel.speedMult} color="#ef4444" />
            <StatBar label="Lateral Stability" value={selectedModel.handlingMult} color="#3b82f6" />
            <StatBar label="Kinetic Shielding" value={selectedModel.id === 'apex' ? 1.4 : 1.0} color="#10b981" />
          </div>

          <div>
            <h2 className="text-[10px] font-black tracking-[0.3em] opacity-30 mb-5 uppercase">Paint Customization</h2>
            <div className="grid grid-cols-4 gap-3">
              {COLOR_PRESETS.map(color => (
                <button
                  key={color}
                  onClick={() => onSetColor(color)}
                  className={`aspect-square rounded-sm border-2 transition-all transform hover:scale-110 relative group ${
                    customColor === color ? 'border-white scale-110 shadow-[0_0_15px_white]' : 'border-white/10 hover:border-white/40'
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {customColor === color && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-1 h-1 bg-white rounded-full animate-ping" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-8">
            <button 
              onClick={onStart}
              className="group relative w-full py-5 md:py-6 bg-white text-black font-black tracking-[0.4em] rounded-sm transition-all overflow-hidden active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <div className="absolute inset-0 bg-blue-600 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors uppercase">Ignition Sequence Start</span>
            </button>
            <div className="text-center mt-4 text-[8px] opacity-20 tracking-widest font-bold">READY FOR DEPLOYMENT // SECTOR 7</div>
          </div>
        </aside>
      </div>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes scan {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 110%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 4s infinite linear;
        }

        @keyframes hover-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(1deg); }
        }
        .animate-hover-float {
          animation: hover-float 5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

function getClipPath(shape: string, id: string) {
  if (id === 'apex') {
    return 'polygon(15% 0%, 85% 0%, 100% 25%, 100% 90%, 85% 100%, 15% 100%, 0% 90%, 0% 25%)';
  }
  switch (shape) {
    case 'sleek': return 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 100%, 0% 100%, 0% 20%)';
    case 'bulky': return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    case 'slim': return 'polygon(50% 0%, 100% 40%, 80% 100%, 20% 100%, 0% 40%)';
    default: return 'polygon(10% 0%, 90% 0%, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0% 90%, 0% 10%)';
  }
}

export default GarageScreen;
