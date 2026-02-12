
import React from 'react';

const Controls: React.FC = () => {
  const handleStart = (direction: string) => {
    window[`nitroMove${direction}`] = true;
  };
  
  const handleEnd = (direction: string) => {
    window[`nitroMove${direction}`] = false;
  };

  const Button = ({ direction, icon, className = "" }: { direction: string, icon: React.ReactNode, className?: string }) => (
    <button 
      onMouseDown={() => handleStart(direction)} 
      onMouseUp={() => handleEnd(direction)}
      onTouchStart={(e) => { e.preventDefault(); handleStart(direction); }}
      onTouchEnd={(e) => { e.preventDefault(); handleEnd(direction); }}
      className={`w-16 h-16 md:w-20 md:h-20 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10 active:bg-white/30 active:scale-90 transition-all pointer-events-auto touch-none ${className}`}
    >
      {icon}
    </button>
  );

  return (
    <div className="md:hidden absolute bottom-0 left-0 w-full h-1/3 flex justify-between px-6 pb-8 pointer-events-none z-20 items-end">
      {/* Steering Cluster (Left side) */}
      <div className="flex gap-4">
        <Button 
          direction="Left" 
          icon={<svg className="w-8 h-8 -rotate-90" fill="white" viewBox="0 0 20 20"><path d="M10 3a1 1 0 01.707.293l5 5a1 1 0 01-1.414 1.414L11 6.414V17a1 1 0 11-2 0V6.414L5.707 9.707a1 1 0 01-1.414-1.414l5-5A1 1 0 0110 3z"/></svg>}
        />
        <Button 
          direction="Right" 
          icon={<svg className="w-8 h-8 rotate-90" fill="white" viewBox="0 0 20 20"><path d="M10 3a1 1 0 01.707.293l5 5a1 1 0 01-1.414 1.414L11 6.414V17a1 1 0 11-2 0V6.414L5.707 9.707a1 1 0 01-1.414-1.414l5-5A1 1 0 0110 3z"/></svg>}
        />
      </div>
      
      {/* Gas/Brake Cluster (Right side) */}
      <div className="flex flex-col gap-4 items-end">
        <Button 
          direction="Up" 
          icon={<svg className="w-8 h-8 rotate-180" fill="white" viewBox="0 0 20 20"><path d="M10 3a1 1 0 01.707.293l5 5a1 1 0 01-1.414 1.414L11 6.414V17a1 1 0 11-2 0V6.414L5.707 9.707a1 1 0 01-1.414-1.414l5-5A1 1 0 0110 3z"/></svg>}
        />
        <Button 
          direction="Down" 
          icon={<svg className="w-8 h-8" fill="white" viewBox="0 0 20 20"><path d="M10 3a1 1 0 01.707.293l5 5a1 1 0 01-1.414 1.414L11 6.414V17a1 1 0 11-2 0V6.414L5.707 9.707a1 1 0 01-1.414-1.414l5-5A1 1 0 0110 3z"/></svg>}
        />
      </div>
    </div>
  );
};

export default Controls;
