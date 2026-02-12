
import React, { useRef, useEffect, useCallback } from 'react';
import { 
  LANE_WIDTH, 
  ROAD_WIDTH, 
  CAR_WIDTH, 
  CAR_HEIGHT, 
  INITIAL_GAME_SPEED, 
  MAX_GAME_SPEED, 
  SPAWN_INTERVAL,
  POWERUP_SPAWN_CHANCE,
  POWERUP_DURATION
} from '../constants';
import { Car, PowerUp, PowerUpType, CarModel } from '../types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface GameCanvasProps {
  dayMode: boolean;
  onGameOver: (score: number) => void;
  onScoreUpdate: (score: number) => void;
  onShieldChange: (shielded: boolean) => void;
  onSpeedChange: (speed: number) => void;
  playerModel: CarModel;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ 
  dayMode, 
  onGameOver, 
  onScoreUpdate,
  onShieldChange,
  onSpeedChange,
  playerModel
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  const gameData = useRef({
    player: { x: 0, y: 0, width: CAR_WIDTH, height: CAR_HEIGHT, color: playerModel.color },
    enemies: [] as Car[],
    powerups: [] as PowerUp[],
    particles: [] as Particle[],
    stars: [] as { x: number, y: number, size: number, speed: number }[],
    roadOffset: 0,
    speed: INITIAL_GAME_SPEED,
    score: 0,
    startTime: Date.now(),
    lastSpawn: 0,
    keys: {} as Record<string, boolean>,
    shieldTimer: 0,
    speedTimer: 0,
    frame: 0
  });

  const initPlayer = useCallback((canvas: HTMLCanvasElement) => {
    const centerX = canvas.width / 2;
    gameData.current.player.x = centerX - CAR_WIDTH / 2;
    gameData.current.player.y = canvas.height - CAR_HEIGHT - 40;
    
    gameData.current.stars = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1
    }));
  }, []);

  const spawnEnemy = (canvas: HTMLCanvasElement) => {
    const lane = Math.floor(Math.random() * 4);
    const laneX = (canvas.width - ROAD_WIDTH) / 2 + lane * LANE_WIDTH + (LANE_WIDTH - CAR_WIDTH) / 2;
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    const enemy: Car = {
      x: laneX,
      y: -CAR_HEIGHT,
      width: CAR_WIDTH,
      height: CAR_HEIGHT,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: gameData.current.speed + (Math.random() * 2 - 1),
      lane
    };
    gameData.current.enemies.push(enemy);

    if (Math.random() < POWERUP_SPAWN_CHANCE) {
      const pLane = Math.floor(Math.random() * 4);
      const pLaneX = (canvas.width - ROAD_WIDTH) / 2 + pLane * LANE_WIDTH + (LANE_WIDTH - 20) / 2;
      const type = Math.random() > 0.5 ? PowerUpType.SHIELD : PowerUpType.SPEED;
      gameData.current.powerups.push({
        x: pLaneX,
        y: -100,
        width: 24,
        height: 24,
        color: type === PowerUpType.SHIELD ? '#3b82f6' : '#fbbf24',
        type,
        active: true
      });
    }
  };

  const createParticle = (x: number, y: number, color: string, isSpeedTrail = false) => {
    const angle = Math.PI / 2 + (Math.random() * 0.4 - 0.2);
    const speed = isSpeedTrail ? Math.random() * 2 + 1 : Math.random() * 1;
    gameData.current.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
      vy: Math.random() * 2 + 1,
      life: 1,
      maxLife: 1,
      size: isSpeedTrail ? Math.random() * 4 + 2 : Math.random() * 3 + 1,
      color
    });
  };

  const update = (time: number, canvas: HTMLCanvasElement) => {
    const gd = gameData.current;
    gd.frame++;
    const { player, enemies, keys, powerups, particles, stars } = gd;

    const effectiveMaxSpeed = MAX_GAME_SPEED * playerModel.speedMult;
    if (gd.speed < effectiveMaxSpeed) {
      gd.speed += 0.001 * playerModel.speedMult;
    }

    const currentSpeed = gd.speedTimer > time ? gd.speed * 1.5 : gd.speed;
    onSpeedChange(gd.speedTimer > time ? 1.5 : 1);

    stars.forEach(s => {
      s.y = (s.y + s.speed * currentSpeed * 0.2) % canvas.height;
    });

    const moveSpeed = 6 * playerModel.handlingMult;
    const roadLeft = (canvas.width - ROAD_WIDTH) / 2;
    const roadRight = roadLeft + ROAD_WIDTH;

    if (keys['ArrowLeft'] || keys['a']) player.x = Math.max(roadLeft, player.x - moveSpeed);
    if (keys['ArrowRight'] || keys['d']) player.x = Math.min(roadRight - player.width, player.x + moveSpeed);
    if (keys['ArrowUp'] || keys['w']) player.y = Math.max(0, player.y - moveSpeed);
    if (keys['ArrowDown'] || keys['s']) player.y = Math.min(canvas.height - player.height, player.y + moveSpeed);

    if (window['nitroMoveLeft']) player.x = Math.max(roadLeft, player.x - moveSpeed);
    if (window['nitroMoveRight']) player.x = Math.min(roadRight - player.width, player.x + moveSpeed);
    if (window['nitroMoveUp']) player.y = Math.max(0, player.y - moveSpeed);
    if (window['nitroMoveDown']) player.y = Math.min(canvas.height - player.height, player.y + moveSpeed);

    if (gd.frame % 2 === 0) {
      const trailColor = dayMode ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.05)';
      const boostColor = playerModel.color;
      const isBoosting = gd.speedTimer > time;
      createParticle(player.x + 5, player.y + player.height - 10, isBoosting ? boostColor : trailColor, isBoosting);
      createParticle(player.x + player.width - 5, player.y + player.height - 10, isBoosting ? boostColor : trailColor, isBoosting);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy + currentSpeed * 0.5;
      p.life -= 0.02;
      if (p.life <= 0) particles.splice(i, 1);
    }

    gd.roadOffset = (gd.roadOffset + currentSpeed) % 60;

    if (time - gd.lastSpawn > SPAWN_INTERVAL - (gd.speed * 50)) {
      spawnEnemy(canvas);
      gd.lastSpawn = time;
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
      enemies[i].y += currentSpeed;
      if (
        player.x < enemies[i].x + enemies[i].width &&
        player.x + player.width > enemies[i].x &&
        player.y < enemies[i].y + enemies[i].height &&
        player.y + player.height > enemies[i].y
      ) {
        if (gd.shieldTimer > time) {
          for(let k=0; k<20; k++) createParticle(enemies[i].x + enemies[i].width/2, enemies[i].y + enemies[i].height/2, '#3b82f6', true);
          enemies.splice(i, 1);
          gd.shieldTimer = 0;
          onShieldChange(false);
          continue;
        } else {
          onGameOver(Math.floor(gd.score));
          return;
        }
      }
      if (enemies[i].y > canvas.height) {
        enemies.splice(i, 1);
        gd.score += 10;
        onScoreUpdate(Math.floor(gd.score));
      }
    }

    for (let i = powerups.length - 1; i >= 0; i--) {
      powerups[i].y += currentSpeed;
      if (
        player.x < powerups[i].x + powerups[i].width &&
        player.x + player.width > powerups[i].x &&
        player.y < powerups[i].y + powerups[i].height &&
        player.y + player.height > powerups[i].y
      ) {
        const type = powerups[i].type;
        for(let k=0; k<15; k++) createParticle(powerups[i].x + powerups[i].width/2, powerups[i].y + powerups[i].height/2, powerups[i].color, true);
        if (type === PowerUpType.SHIELD) {
          gd.shieldTimer = time + POWERUP_DURATION;
          onShieldChange(true);
        } else {
          gd.speedTimer = time + POWERUP_DURATION;
          onSpeedChange(1.5);
        }
        powerups.splice(i, 1);
      } else if (powerups[i].y > canvas.height) {
        powerups.splice(i, 1);
      }
    }

    onShieldChange(gd.shieldTimer > time);
  };

  const drawCar = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, color: string, model: CarModel, isNight: boolean) => {
    const { shape, id } = model;
    
    // Check if it's the APEX model for special rendering
    if (id === 'apex') {
      // Body Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(x + 2, y + 2, width, height);

      // Main Silver Body
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x + width * 0.15, y);
      ctx.lineTo(x + width * 0.85, y);
      ctx.bezierCurveTo(x + width * 1.1, y + height * 0.3, x + width * 1.1, y + height * 0.7, x + width * 0.9, y + height);
      ctx.lineTo(x + width * 0.1, y + height);
      ctx.bezierCurveTo(x - width * 0.1, y + height * 0.7, x - width * 0.1, y + height * 0.3, x + width * 0.15, y);
      ctx.fill();

      // Neon Cyan Accents (based on image)
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + width * 0.1, y + height * 0.2);
      ctx.bezierCurveTo(x - 5, y + height * 0.5, x + 10, y + height * 0.8, x + width * 0.2, y + height * 0.9);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(x + width * 0.9, y + height * 0.2);
      ctx.bezierCurveTo(x + width + 5, y + height * 0.5, x + width - 10, y + height * 0.8, x + width * 0.8, y + height * 0.9);
      ctx.stroke();

      // Aerodynamic Black Insets
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(x + width * 0.3, y + height * 0.4);
      ctx.lineTo(x + width * 0.7, y + height * 0.4);
      ctx.lineTo(x + width * 0.8, y + height * 0.8);
      ctx.lineTo(x + width * 0.2, y + height * 0.8);
      ctx.fill();

      // Multi-Headlight Array (White)
      ctx.fillStyle = '#ffffff';
      for(let i=0; i<3; i++) {
        ctx.fillRect(x + 8 + i*4, y + 5, 2, 2);
        ctx.fillRect(x + width - 12 - i*4, y + 5, 2, 2);
      }

    } else {
      // Standard drawing for other models
      ctx.fillStyle = color;
      ctx.beginPath();
      switch(shape) {
        case 'sleek':
          ctx.moveTo(x + width*0.2, y);
          ctx.lineTo(x + width*0.8, y);
          ctx.lineTo(x + width, y + height*0.3);
          ctx.lineTo(x + width, y + height);
          ctx.lineTo(x, y + height);
          ctx.lineTo(x, y + height*0.3);
          break;
        case 'bulky':
          ctx.rect(x, y, width, height);
          break;
        case 'slim':
          ctx.moveTo(x + width*0.5, y);
          ctx.lineTo(x + width, y + height*0.4);
          ctx.lineTo(x + width*0.8, y + height);
          ctx.lineTo(x + width*0.2, y + height);
          ctx.lineTo(x, y + height*0.4);
          break;
        default: // standard
          ctx.moveTo(x + width*0.1, y);
          ctx.lineTo(x + width*0.9, y);
          ctx.lineTo(x + width, y + height*0.1);
          ctx.lineTo(x + width, y + height*0.9);
          ctx.lineTo(x + width*0.9, y + height);
          ctx.lineTo(x + width*0.1, y + height);
          ctx.lineTo(x, y + height*0.9);
          ctx.lineTo(x, y + height*0.1);
      }
      ctx.closePath();
      ctx.fill();
    }

    // Common Parts: Wheels (Black)
    ctx.fillStyle = '#000';
    ctx.fillRect(x - 2, y + 10, 5, 15);
    ctx.fillRect(x + width - 3, y + 10, 5, 15);
    ctx.fillRect(x - 2, y + height - 25, 5, 15);
    ctx.fillRect(x + width - 3, y + height - 25, 5, 15);
    
    // Windshield (Sky blue / grey tint)
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + width * 0.1, y + 12, width * 0.8, 15);

    // Night Mode Headlight Beams
    if (isNight) {
      const headlightGradient = ctx.createLinearGradient(x, y, x, y - 180);
      headlightGradient.addColorStop(0, 'rgba(255, 255, 220, 0.5)');
      headlightGradient.addColorStop(1, 'rgba(255, 255, 220, 0)');
      ctx.fillStyle = headlightGradient;
      ctx.beginPath();
      ctx.moveTo(x + 5, y);
      ctx.lineTo(x - 70, y - 220);
      ctx.lineTo(x + 70, y - 220);
      ctx.lineTo(x + 15, y);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + width - 15, y);
      ctx.lineTo(x + width - 70, y - 220);
      ctx.lineTo(x + width + 70, y - 220);
      ctx.lineTo(x + width - 5, y);
      ctx.fill();
    }
  };

  const draw = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, time: number) => {
    const gd = gameData.current;
    const { player, enemies, powerups, particles, stars, roadOffset } = gd;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const roadLeft = (canvas.width - ROAD_WIDTH) / 2;

    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (dayMode) {
      skyGradient.addColorStop(0, '#7dd3fc');
      skyGradient.addColorStop(1, '#bae6fd');
    } else {
      skyGradient.addColorStop(0, '#0f172a');
      skyGradient.addColorStop(1, '#1e293b');
    }
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(s => {
      ctx.fillStyle = dayMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.8)';
      if (dayMode) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 20, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const alpha = 0.5 + Math.sin(time * 0.005 + s.x) * 0.5;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }
    });

    ctx.fillStyle = dayMode ? '#15803d' : '#064e3b';
    ctx.fillRect(roadLeft - 40, 0, 40, canvas.height);
    ctx.fillRect(roadLeft + ROAD_WIDTH, 0, 40, canvas.height);
    
    ctx.fillStyle = dayMode ? '#334155' : '#0f172a';
    ctx.fillRect(roadLeft, 0, ROAD_WIDTH, canvas.height);

    particles.forEach(p => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1.0;

    ctx.strokeStyle = '#ffffff';
    ctx.setLineDash([30, 60]);
    ctx.lineDashOffset = -roadOffset;
    ctx.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(roadLeft + i * LANE_WIDTH, 0);
      ctx.lineTo(roadLeft + i * LANE_WIDTH, canvas.height);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    const pulse = Math.sin(time * 0.01) * 5;
    powerups.forEach(p => {
      ctx.shadowBlur = 15 + pulse;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x + p.width/2, p.y + p.height/2, p.width/2 + pulse/2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x + p.width/2, p.y + p.height/2, p.width/4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    enemies.forEach(e => {
      // Mock a basic model for enemies to use the standard draw logic
      const mockModel: CarModel = { id: 'enemy', name: 'Traffic', color: e.color, shape: 'standard', speedMult: 1, handlingMult: 1, unlockedAt: 0, description: '' };
      drawCar(ctx, e.x, e.y, e.width, e.height, e.color, mockModel, false);
    });

    if (gd.shieldTimer > time) {
       ctx.shadowBlur = 20;
       ctx.shadowColor = '#3b82f6';
       ctx.strokeStyle = '#3b82f6';
       ctx.lineWidth = 3;
       ctx.strokeRect(player.x - 5, player.y - 5, player.width + 10, player.height + 10);
    }
    
    drawCar(ctx, player.x, player.y, player.width, player.height, playerModel.color, playerModel, !dayMode);
    ctx.shadowBlur = 0;
  };

  const loop = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    update(time, canvas);
    draw(ctx, canvas, time);
    requestRef.current = requestAnimationFrame(loop);
  }, [dayMode, onGameOver, onScoreUpdate, onShieldChange, onSpeedChange, playerModel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initPlayer(canvas);
    };
    window.addEventListener('resize', resize);
    resize();
    const handleKeyDown = (e: KeyboardEvent) => { gameData.current.keys[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { gameData.current.keys[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    requestRef.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      // Clear movement flags on unmount to prevent sticking when switching screens
      ['Left', 'Right', 'Up', 'Down'].forEach(dir => {
        window[`nitroMove${dir}`] = false;
      });
    };
  }, [loop, initPlayer]);

  return (
    <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full block" />
  );
};

export default GameCanvas;
