
import React, { useState, useEffect, useCallback } from 'react';
import GameCanvas from './components/GameCanvas';
import HUD from './components/HUD';
import GameOver from './components/GameOver';
import StartScreen from './components/StartScreen';
import GarageScreen from './components/GarageScreen';
import Controls from './components/Controls';
import { GameState, CarModel } from './types';
import { getRacingTip } from './services/geminiService';
import { CAR_MODELS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('nitro-rush-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [dayMode, setDayMode] = useState(false);
  const [geminiMessage, setGeminiMessage] = useState<string>('');
  const [isShielded, setIsShielded] = useState(false);
  const [speedBoost, setSpeedBoost] = useState(1);
  const [selectedModel, setSelectedModel] = useState<CarModel>(CAR_MODELS[0]);
  const [customColor, setCustomColor] = useState<string>(CAR_MODELS[0].color);

  // Power-up instance IDs to force HUD animation resets
  const [shieldPickupId, setShieldPickupId] = useState(0);
  const [boostPickupId, setBoostPickupId] = useState(0);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('nitro-rush-highscore', score.toString());
    }
  }, [score, highScore]);

  const clearMovementFlags = () => {
    ['Left', 'Right', 'Up', 'Down'].forEach(dir => {
      window[`nitroMove${dir}`] = false;
    });
  };

  const handleGameOver = useCallback(async (finalScore: number) => {
    setGameState(GameState.GAMEOVER);
    setScore(finalScore);
    clearMovementFlags();
    const tip = await getRacingTip(finalScore);
    setGeminiMessage(tip);
  }, []);

  const startGame = () => {
    setScore(0);
    setGeminiMessage('');
    setGameState(GameState.PLAYING);
    setIsShielded(false);
    setSpeedBoost(1);
    setShieldPickupId(0);
    setBoostPickupId(0);
  };

  const goToGarage = () => {
    clearMovementFlags();
    setGameState(GameState.GARAGE);
  };

  const goToMenu = () => {
    clearMovementFlags();
    setGameState(GameState.START);
  };

  const toggleDayMode = () => setDayMode(!dayMode);

  // Sync custom color when model changes if color was default
  useEffect(() => {
    setCustomColor(selectedModel.color);
  }, [selectedModel]);

  return (
    <div className={`relative w-full h-screen overflow-hidden ${dayMode ? 'bg-sky-200' : 'bg-slate-950'} transition-colors duration-1000`}>
      {gameState === GameState.START && (
        <StartScreen onEnterGarage={goToGarage} highScore={highScore} />
      )}

      {gameState === GameState.GARAGE && (
        <GarageScreen 
          highScore={highScore}
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
          customColor={customColor}
          onSetColor={setCustomColor}
          onBack={goToMenu}
          onStart={startGame}
        />
      )}

      {gameState === GameState.PLAYING && (
        <>
          <HUD 
            score={score} 
            highScore={highScore} 
            dayMode={dayMode} 
            onToggleDay={toggleDayMode}
            isShielded={isShielded}
            speedBoost={speedBoost}
            selectedModel={{...selectedModel, color: customColor}}
            shieldPickupId={shieldPickupId}
            boostPickupId={boostPickupId}
          />
          <GameCanvas 
            dayMode={dayMode} 
            onGameOver={handleGameOver} 
            onScoreUpdate={setScore} 
            onShieldChange={(active) => {
              setIsShielded(active);
              if (active) setShieldPickupId(prev => prev + 1);
            }}
            onSpeedChange={(mult) => {
              setSpeedBoost(mult);
              if (mult > 1) setBoostPickupId(prev => prev + 1);
            }}
            playerModel={{...selectedModel, color: customColor}}
          />
          <Controls />
        </>
      )}

      {gameState === GameState.GAMEOVER && (
        <GameOver 
          score={score} 
          highScore={highScore} 
          onRestart={startGame} 
          onGarage={goToGarage}
          onMenu={goToMenu}
          tip={geminiMessage}
        />
      )}
    </div>
  );
};

export default App;
