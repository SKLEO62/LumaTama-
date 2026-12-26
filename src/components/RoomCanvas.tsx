import React, { useEffect, useRef } from 'react';
import { SKIN_FILTERS } from './LumiSprite';

export type RoomId = 'cyber' | 'sakura' | 'studio' | 'balcony';

interface RoomCanvasProps {
  sleeping: boolean;
  mood: number;
  health: number;
  skin: string;
  accessory: string;
  room: RoomId;
  poseRef: React.MutableRefObject<number>;
  poseUntilRef: React.MutableRefObject<number>;
  onTap?: () => void;
}

export const RoomCanvas: React.FC<RoomCanvasProps> = ({
  sleeping,
  mood,
  health,
  skin,
  accessory,
  room,
  poseRef,
  poseUntilRef,
  onTap,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sheetRef = useRef<HTMLImageElement | null>(null);
  const stateRef = useRef({ sleeping, mood, health, skin, accessory, room });
  stateRef.current = { sleeping, mood, health, skin, accessory, room };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!sheetRef.current) {
      const img = new Image();
      img.src = '/assets/lumi-spritesheet-16.png';
      sheetRef.current = img;
    }

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(300, Math.round(rect.width));
      const targetH = Math.max(260, Math.round(rect.height));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    syncSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(canvas);

    let frame = 0;
    let animId = 0;
    // Ambient falling petals / sparkles
    const particles = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 59) % 480,
      y: (i * 43) % 320,
      speed: 0.25 + (i % 4) * 0.12,
      size: 2 + (i % 3),
    }));

    const idleCycle = [0, 0, 1, 0, 4, 4, 2, 0, 15, 0];

    const drawNeonFoxSign = (x: number, y: number, s = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.strokeStyle = '#ff63e8';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#f472b6';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(-20, -4);
      ctx.lineTo(-15, -22);
      ctx.lineTo(-6, -12);
      ctx.lineTo(6, -12);
      ctx.lineTo(15, -22);
      ctx.lineTo(20, -4);
      ctx.lineTo(12, 10);
      ctx.lineTo(0, 16);
      ctx.lineTo(-12, 10);
      ctx.closePath();
      ctx.stroke();
      // eyes
      ctx.strokeStyle = '#67e8f9';
      ctx.shadowColor = '#22d3ee';
      ctx.beginPath();
      ctx.moveTo(-9, -1); ctx.lineTo(-5, 2);
      ctx.moveTo(9, -1); ctx.lineTo(5, 2);
      ctx.stroke();
      ctx.restore();
    };

    const drawAccessory = (acc: string, cx: number, topY: number, scale: number) => {
      if (!acc || acc === 'none') return;
      ctx.save();
      ctx.translate(cx, topY);
      ctx.scale(scale, scale);

      if (acc === 'crown') {
        ctx.fillStyle = '#fbbf24';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(-24, 10);
        ctx.lineTo(-18, -14);
        ctx.lineTo(-8, -2);
        ctx.lineTo(0, -18);
        ctx.lineTo(8, -2);
        ctx.lineTo(18, -14);
        ctx.lineTo(24, 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.arc(0, 2, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc === 'halo') {
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#fde047';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.ellipse(0, -14, 30, 8, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (acc === 'bow') {
        ctx.fillStyle = '#f472b6';
        ctx.strokeStyle = '#fbcfe8';
        ctx.lineWidth = 1.6;
        ctx.shadowColor = '#ec4899';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(-2, 4); ctx.lineTo(-22, -8); ctx.lineTo(-22, 16); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(2, 4); ctx.lineTo(22, -8); ctx.lineTo(22, 16); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fdf2f8';
        ctx.beginPath();
        ctx.arc(0, 4, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (acc === 'beanie') {
        ctx.fillStyle = '#7c3aed';
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 14, 28, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ec4899';
        ctx.fillRect(-30, 10, 60, 8);
      } else if (acc === 'glasses') {
        ctx.fillStyle = 'rgba(34,211,238,0.38)';
        ctx.strokeStyle = '#f472b6';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.roundRect(-28, 36, 22, 12, 5);
        ctx.roundRect(6, 36, 22, 12, 5);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-6, 42);
        ctx.lineTo(6, 42);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawCyberRoom = (w: number, h: number, phase: string, p: string[]) => {
      const floorY = Math.round(h * 0.72);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, p[0]);
      grad.addColorStop(0.55, p[1]);
      grad.addColorStop(1, p[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Left bed silhouette (matching mockup interior)
      ctx.fillStyle = '#25144a';
      ctx.fillRect(0, floorY - 38, Math.round(w * 0.22), 38);
      ctx.fillStyle = '#5b21b6';
      ctx.fillRect(0, floorY - 46, Math.round(w * 0.21), 16);
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.roundRect(8, floorY - 56, 36, 14, 6);
      ctx.fill();

      // Floor lamp
      ctx.fillStyle = '#4c1d95';
      ctx.fillRect(Math.round(w * 0.26), floorY - 120, 4, 120);
      ctx.fillStyle = '#f0abfc';
      ctx.shadowColor = '#e879f9';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(Math.round(w * 0.26) - 16, floorY - 116);
      ctx.lineTo(Math.round(w * 0.26) + 20, floorY - 116);
      ctx.lineTo(Math.round(w * 0.26) + 12, floorY - 138);
      ctx.lineTo(Math.round(w * 0.26) - 8, floorY - 138);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Glowing neon fox sign on the wall
      drawNeonFoxSign(Math.round(w * 0.42), Math.round(h * 0.24), Math.min(1, w / 420));

      // Window & skyline on the right
      const winW = Math.round(Math.min(168, w * 0.35));
      const winH = Math.round(h * 0.50);
      const winX = Math.round(w - winW - Math.max(14, w * 0.04));
      const winY = Math.round(h * 0.08);
      ctx.fillStyle = '#0c102b';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 3;
      ctx.fillRect(winX, winY, winW, winH);
      ctx.strokeRect(winX, winY, winW, winH);
      ctx.fillStyle = p[1];
      ctx.fillRect(winX + 5, winY + 5, winW - 10, winH - 12);

      const cityCols = Math.max(9, Math.floor((winW - 10) / 14));
      for (let i = 0; i < cityCols * 2; i++) {
        const bx = winX + 7 + ((i * 27) % Math.max(1, winW - 24));
        const bh = 22 + ((i * 37) % Math.max(18, Math.round(winH * 0.55)));
        const by = winY + winH - 7 - bh;
        ctx.fillStyle = '#10102d';
        ctx.fillRect(bx, by, 12, bh);
        for (let j = 0; j < 6; j++) {
          const wy = by + 4 + j * 14;
          if ((i + j) % 2 === 0 && wy < winY + winH - 12) {
            ctx.fillStyle = (i + j) % 3 ? p[3] : p[4];
            ctx.fillRect(bx + 3, wy, 3, 4);
          }
        }
      }

      // Sun / Moon
      const orbX = winX + Math.round(winW * 0.68);
      const orbY = winY + (phase === 'day' ? 38 : phase === 'sunset' ? 56 : 44);
      ctx.fillStyle = phase === 'day' ? '#ffe9a6' : phase === 'sunset' ? '#ffb1c7' : '#d9e8ff';
      ctx.beginPath();
      ctx.arc(orbX, orbY, 17, 0, Math.PI * 2);
      ctx.fill();
      if (phase === 'night') {
        ctx.fillStyle = p[1];
        ctx.beginPath();
        ctx.arc(orbX + 7, orbY - 5, 15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Indoor potted plant on right corner
      ctx.fillStyle = '#581c87';
      ctx.fillRect(w - 42, floorY - 26, 22, 26);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.ellipse(w - 38, floorY - 38, 12, 5, -0.5, 0, Math.PI * 2);
      ctx.ellipse(w - 24, floorY - 40, 12, 5, 0.5, 0, Math.PI * 2);
      ctx.ellipse(w - 31, floorY - 48, 6, 13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Floor
      ctx.fillStyle = '#120d2b';
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.fillStyle = '#4c1d95';
      ctx.fillRect(0, floorY, w, 2);
      for (let i = 0; i < Math.ceil(w / 54); i++) {
        ctx.fillStyle = '#432a72';
        ctx.fillRect(i * 54, Math.round(floorY + (h - floorY) * 0.45), 34, 2);
      }
      return floorY;
    };

    const drawSakuraRoom = (w: number, h: number) => {
      const floorY = Math.round(h * 0.72);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e1040');
      grad.addColorStop(0.55, '#4c1d6e');
      grad.addColorStop(1, '#180c33');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Moon
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(Math.round(w * 0.72), Math.round(h * 0.24), 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Torii gate
      const tx = Math.round(w * 0.58);
      const ty = floorY;
      ctx.fillStyle = '#be185d';
      ctx.fillRect(tx - 58, ty - 115, 116, 12);
      ctx.fillRect(tx - 48, ty - 95, 96, 8);
      ctx.fillRect(tx - 40, ty - 108, 10, 108);
      ctx.fillRect(tx + 30, ty - 108, 10, 108);

      // Cherry blossom tree trunk + canopy on left
      ctx.fillStyle = '#3b1c4a';
      ctx.fillRect(28, floorY - 140, 26, 140);
      const puffs = [
        [20, 90, 56], [76, 68, 52], [128, 86, 40], [34, 130, 44], [90, 112, 38],
      ];
      puffs.forEach(([px, py, r], i) => {
        ctx.fillStyle = i % 2 ? '#f472b6' : '#fbcfe8';
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Reflecting pond floor
      const waterGrad = ctx.createLinearGradient(0, floorY, 0, h);
      waterGrad.addColorStop(0, '#3b1d70');
      waterGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.strokeStyle = '#f472b6';
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(40 + i * 95, floorY + 18 + (i % 2) * 18);
        ctx.lineTo(100 + i * 95, floorY + 18 + (i % 2) * 18);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      return floorY;
    };

    const drawStudioRoom = (w: number, h: number) => {
      const floorY = Math.round(h * 0.72);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0f0a2b');
      grad.addColorStop(0.65, '#1d1145');
      grad.addColorStop(1, '#08051a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // RGB floating shelves
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(28, 66, 98, 8);
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(28, 74, 98, 2);

      // Dual gaming monitors
      const monY = floorY - 122;
      const mx1 = Math.round(w * 0.2);
      const mx2 = Math.round(w * 0.56);
      [[mx1, '#22d3ee'], [mx2, '#e879f9']].forEach(([mx, col]) => {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = col as string;
        ctx.lineWidth = 3;
        ctx.shadowColor = col as string;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(mx as number, monY, Math.round(w * 0.26), 68, 6);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = col as string;
        ctx.globalAlpha = 0.2;
        ctx.fillRect((mx as number) + 6, monY + 6, Math.round(w * 0.26) - 12, 56);
        ctx.globalAlpha = 1;
      });

      // Desk
      ctx.fillStyle = '#3b1c71';
      ctx.fillRect(0, floorY - 40, w, 12);
      ctx.fillStyle = '#170f2b';
      ctx.fillRect(0, floorY - 28, w, 28);

      // Neon grid floor
      ctx.fillStyle = '#0c0820';
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.strokeStyle = 'rgba(103,232,249,0.28)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const y = floorY + i * ((h - floorY) / 5);
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(w / 2 + i * 35, floorY);
        ctx.lineTo(w / 2 + i * 110, h);
        ctx.stroke();
      }
      return floorY;
    };

    const drawBalconyRoom = (w: number, h: number, phase: string, p: string[]) => {
      const floorY = Math.round(h * 0.72);
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, phase === 'day' ? '#1e40af' : '#090e2b');
      grad.addColorStop(0.65, p[1]);
      grad.addColorStop(1, '#150d30');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Big luminous moon
      ctx.fillStyle = '#f8fafc';
      ctx.shadowColor = '#93c5fd';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.arc(Math.round(w * 0.76), Math.round(h * 0.22), 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Panoramic skyline
      for (let i = 0; i < 16; i++) {
        const bx = (i * Math.ceil(w / 14)) % w;
        const bh = 40 + ((i * 53) % 120);
        const by = floorY - bh;
        ctx.fillStyle = i % 2 ? '#111638' : '#1b1340';
        ctx.fillRect(bx, by, 30, bh);
        for (let j = 0; j < 5; j++) {
          const wy = by + 8 + j * 16;
          if ((i + j) % 2 === 0 && wy < floorY - 12) {
            ctx.fillStyle = (i + j) % 3 ? '#67e8f9' : '#f472b6';
            ctx.fillRect(bx + 6, wy, 4, 5);
            ctx.fillRect(bx + 18, wy, 4, 5);
          }
        }
      }

      // Balcony railing
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, floorY - 46); ctx.lineTo(w, floorY - 46); ctx.stroke();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      for (let x = 20; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, floorY - 46); ctx.lineTo(x, floorY); ctx.stroke();
      }

      // Deck floor
      ctx.fillStyle = '#170f2e';
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(0, floorY, w, 3);
      return floorY;
    };

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const pet = stateRef.current;

      ctx.clearRect(0, 0, w, h);

      const hour = new Date().getHours();
      const phase = hour >= 6 && hour < 10 ? 'dawn' : hour >= 10 && hour < 17 ? 'day' : hour >= 17 && hour < 20 ? 'sunset' : 'night';
      const palettes: Record<string, string[]> = {
        dawn: ['#43265f', '#5b347b', '#21122f', '#f3a5dc', '#ffbf83'],
        day: ['#315b91', '#3d6c9d', '#18284c', '#b9efff', '#ffe49a'],
        sunset: ['#6a315f', '#44204f', '#1d102e', '#ff9ac8', '#ffb56b'],
        night: ['#10194a', '#20134a', '#090719', '#5adfff', '#f77bdc'],
      };
      const p = palettes[phase];

      const floorY =
        pet.room === 'sakura' ? drawSakuraRoom(w, h) :
        pet.room === 'studio' ? drawStudioRoom(w, h) :
        pet.room === 'balcony' ? drawBalconyRoom(w, h, phase, p) :
        drawCyberRoom(w, h, phase, p);

      // Glowing cyan neon pedestal
      const centerX = Math.round(w / 2);
      const platY = Math.round(h * 0.855);
      const platRx = Math.round(Math.min(148, w * 0.34));
      const platRy = Math.round(Math.max(18, h * 0.052));
      ctx.save();
      ctx.strokeStyle = pet.room === 'sakura' ? '#f472b6' : '#55eaff';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = pet.room === 'sakura' ? '#ec4899' : '#57eaff';
      ctx.beginPath();
      ctx.ellipse(centerX, platY, platRx, platRy, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Determine active sprite frame from 4x4 sheet
      const now = Date.now();
      let poseIndex: number;
      if (pet.sleeping) {
        poseIndex = 5; // sleeping curled up with Zzz
      } else if (pet.health < 35) {
        poseIndex = 13; // sick with thermometer
      } else if (pet.mood < 25) {
        poseIndex = 3; // crying sad
      } else if (now < poseUntilRef.current) {
        poseIndex = poseRef.current;
      } else {
        poseIndex = idleCycle[Math.floor(frame / 55) % idleCycle.length];
      }

      // Gentle walking sway only on walk frames
      const walkOffsetX = poseIndex === 10 ? -Math.sin(frame * 0.05) * 14 : poseIndex === 11 ? Math.sin(frame * 0.05) * 14 : 0;

      // Pet shadow
      ctx.fillStyle = 'rgba(9,7,22,0.75)';
      ctx.beginPath();
      ctx.ellipse(centerX + walkOffsetX, platY - 8, Math.round(platRx * 0.56), Math.round(platRy * 0.56), 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw Lumi from 4x4 transparent sheet
      const sheet = sheetRef.current;
      if (sheet && sheet.complete && sheet.naturalWidth > 0) {
        const col = poseIndex % 4;
        const row = Math.floor(poseIndex / 4);
        const sx = col * 256;
        const sy = row * 256;

        const targetSize = Math.min(235, Math.max(175, h * 0.58));
        const bob = pet.sleeping ? 0 : poseIndex === 9 ? -Math.abs(Math.sin(frame * 0.14)) * 10 : Math.sin(frame * 0.09) * 3;
        const dx = Math.round(centerX + walkOffsetX - targetSize / 2);
        const dy = Math.round(platY - 2 - targetSize + bob);

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.shadowColor = pet.skin === 'rose' ? '#f472b6' : pet.skin === 'ice' ? '#38bdf8' : pet.skin === 'gold' ? '#fbbf24' : '#bd78ff';
        ctx.shadowBlur = 16;
        ctx.filter = SKIN_FILTERS[pet.skin || 'default'] || 'none';
        ctx.drawImage(sheet, sx, sy, 256, 256, dx, dy, targetSize, targetSize);
        ctx.restore();

        // Draw equipped accessory overlay when awake and facing forward
        const isSideProfile = poseIndex === 10 || poseIndex === 11;
        if (!pet.sleeping && pet.accessory !== 'none' && !(isSideProfile && pet.accessory === 'glasses')) {
          drawAccessory(pet.accessory, centerX + walkOffsetX, dy + Math.round(targetSize * 0.11), targetSize / 215);
        }
      }

      // Floating ambient particles (petals in Sakura, glowing pixels elsewhere)
      particles.forEach((pt, idx) => {
        pt.y = pet.room === 'sakura'
          ? (pt.y + pt.speed) % floorY
          : (pt.y - pt.speed * 0.35 + floorY) % floorY;
        pt.x = (pt.x + (pet.room === 'sakura' ? 0.35 : 0.22)) % w;
        ctx.fillStyle = pet.room === 'sakura'
          ? (idx % 2 ? '#fbcfe8' : '#f472b6')
          : (idx % 2 ? '#f77cff' : '#54eaff');
        ctx.globalAlpha = pet.room === 'sakura' ? 0.85 : 0.7;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
      });
      ctx.globalAlpha = 1;

      frame++;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      if (ro) ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onClick={onTap}
      className="w-full h-full block cursor-pointer relative z-0"
    />
  );
};
