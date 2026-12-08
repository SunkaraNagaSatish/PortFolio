import { useEffect, useRef, useState } from 'react';

const CYAN = '#2dd4bf';
const VIOLET = '#7c5cff';
const GREEN = '#34d399';
const AMBER = '#fbbf24';
const DIM = '#52586a';
const MONO = '500 10px "JetBrains Mono", monospace';
const MONO_SM = '500 9px "JetBrains Mono", monospace';
const CYCLE_MS = 8000;

/* ═══════════════════════════════════════════════
   SCENE 1 — Voice-AI Barge-In Visualizer
   ═══════════════════════════════════════════════ */

function drawBargeIn(ctx, w, h, time) {
  const midY = h * 0.5;
  const aiY = midY - 28;
  const userY = midY + 28;
  const padX = 20;
  const waveW = w - padX * 2;

  // Barge-in happens at this X fraction
  const bargePoint = 0.6;
  const bargeX = padX + waveW * bargePoint;

  // Cycling interrupt animation (loops every ~4s)
  const cycle = (time % 4) / 4;
  // Phase 0-0.6: AI speaking, 0.6-0.7: user interrupts, 0.7-1: AI cut
  const aiCutoff = cycle < 0.6 ? 1 : cycle < 0.7 ? 1 - (cycle - 0.6) / 0.1 : 0.3;
  const userActive = cycle >= 0.5 && cycle < 0.85;
  const interrupted = cycle >= 0.65;

  // Labels
  ctx.font = MONO;
  ctx.textAlign = 'left';

  // AI label
  ctx.fillStyle = VIOLET;
  ctx.fillText('ai.voice', padX, aiY - 22);

  // User label
  ctx.fillStyle = CYAN;
  ctx.fillText('user.voice', padX, userY - 22);

  // Draw AI waveform
  ctx.beginPath();
  ctx.strokeStyle = VIOLET;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.9;
  for (let x = 0; x < waveW; x++) {
    const frac = x / waveW;
    // AI amplitude decreases after barge point when interrupted
    let amp = 12;
    if (interrupted && frac > bargePoint) {
      amp *= Math.max(0, 1 - (frac - bargePoint) / 0.15) * aiCutoff;
    }
    const freq = 0.08 + frac * 0.04;
    const y = aiY + Math.sin((x + time * 120) * freq) * amp * (0.5 + Math.sin(frac * 6 + time * 3) * 0.5);
    if (x === 0) ctx.moveTo(padX + x, y);
    else ctx.lineTo(padX + x, y);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Barge-in cut line
  if (interrupted) {
    ctx.save();
    ctx.strokeStyle = '#f87171';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.globalAlpha = 0.6 + Math.sin(time * 8) * 0.3;
    ctx.beginPath();
    ctx.moveTo(bargeX, aiY - 16);
    ctx.lineTo(bargeX, aiY + 16);
    ctx.stroke();
    ctx.restore();

    // "interrupted" label
    ctx.font = MONO_SM;
    ctx.fillStyle = '#f87171';
    ctx.globalAlpha = 0.7 + Math.sin(time * 6) * 0.3;
    ctx.textAlign = 'left';
    ctx.fillText('← interrupted', bargeX + 6, aiY - 10);
    ctx.globalAlpha = 1;
  }

  // Draw User waveform
  ctx.beginPath();
  ctx.strokeStyle = CYAN;
  ctx.lineWidth = 2;
  for (let x = 0; x < waveW; x++) {
    const frac = x / waveW;
    let amp = userActive ? 14 : 3;
    // User only spikes around the barge region
    if (userActive) {
      const dist = Math.abs(frac - bargePoint);
      amp *= Math.max(0.15, 1 - dist * 4);
    }
    const freq = 0.12 + frac * 0.03;
    const y = userY + Math.sin((x + time * 90) * freq) * amp * (0.4 + Math.sin(frac * 8 + time * 4) * 0.6);
    if (x === 0) ctx.moveTo(padX + x, y);
    else ctx.lineTo(padX + x, y);
  }
  ctx.stroke();

  // Status line at bottom
  ctx.font = MONO;
  ctx.textAlign = 'center';
  ctx.fillStyle = interrupted ? '#f87171' : DIM;
  const statusText = interrupted ? 'voice.status → interrupted' : 'voice.status → streaming';
  ctx.fillText(statusText, w / 2, h - 12);
}

/* ═══════════════════════════════════════════════
   SCENE 2 — Live RAG Pipeline
   ═══════════════════════════════════════════════ */

function drawRAG(ctx, w, h, time) {
  const padX = 16;
  const pipeY = h * 0.42;

  // Pipeline stages (left to right)
  const stages = [
    { label: 'query', color: CYAN, x: 0.08 },
    { label: 'embed', color: VIOLET, x: 0.28 },
    { label: 'retrieve', color: GREEN, x: 0.52 },
    { label: 'generate', color: AMBER, x: 0.78 },
  ];

  // Progress cycles every 5s
  const cycle = (time % 5) / 5;

  // Draw connecting arrows
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 5]);
  for (let i = 0; i < stages.length - 1; i++) {
    const x1 = padX + stages[i].x * (w - padX * 2) + 18;
    const x2 = padX + stages[i + 1].x * (w - padX * 2) - 18;
    ctx.beginPath();
    ctx.moveTo(x1, pipeY);
    ctx.lineTo(x2, pipeY);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Draw stage nodes
  stages.forEach((stage, i) => {
    const x = padX + stage.x * (w - padX * 2);
    const stageProgress = Math.max(0, Math.min(1, (cycle - i * 0.2) / 0.25));
    const active = stageProgress > 0 && stageProgress < 1;
    const completed = stageProgress >= 1;

    // Glow when active
    if (active || completed) {
      const glow = ctx.createRadialGradient(x, pipeY, 2, x, pipeY, 28);
      glow.addColorStop(0, stage.color + (active ? '40' : '20'));
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, pipeY, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    // Node circle
    const r = active ? 14 + Math.sin(time * 5) * 2 : 12;
    ctx.strokeStyle = completed || active ? stage.color : DIM;
    ctx.lineWidth = active ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.arc(x, pipeY, r, 0, Math.PI * 2);
    ctx.stroke();

    // Inner fill dot
    if (completed || active) {
      ctx.fillStyle = stage.color;
      ctx.globalAlpha = active ? 0.6 + Math.sin(time * 6) * 0.4 : 0.3;
      ctx.beginPath();
      ctx.arc(x, pipeY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Label
    ctx.font = MONO_SM;
    ctx.fillStyle = completed || active ? stage.color : DIM;
    ctx.textAlign = 'center';
    ctx.fillText(stage.label, x, pipeY + r + 16);
  });

  // Token particles traveling between active stages
  const activeStage = Math.floor(cycle / 0.25);
  if (activeStage < stages.length - 1) {
    const from = stages[activeStage];
    const to = stages[activeStage + 1];
    const fromX = padX + from.x * (w - padX * 2);
    const toX = padX + to.x * (w - padX * 2);
    const localProgress = (cycle % 0.25) / 0.25;

    for (let p = 0; p < 3; p++) {
      const t = (localProgress + p * 0.15) % 1;
      const px = fromX + (toX - fromX) * t;
      const py = pipeY + Math.sin(t * Math.PI) * -8;
      const alpha = Math.min(1, t * 5, (1 - t) * 5);

      ctx.globalAlpha = alpha * 0.8;
      ctx.fillStyle = from.color;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  // k-NN visualization when retrieve is active (small point cloud)
  if (activeStage >= 1 && activeStage <= 2) {
    const retrieveX = padX + stages[2].x * (w - padX * 2);
    const cloudY = pipeY - 45;
    ctx.font = MONO_SM;
    ctx.fillStyle = GREEN;
    ctx.globalAlpha = 0.5;
    ctx.textAlign = 'center';
    ctx.fillText('k-NN', retrieveX, cloudY - 18);
    ctx.globalAlpha = 1;

    // Scatter points
    const seed = 42;
    for (let i = 0; i < 12; i++) {
      const angle = (seed + i * 31) % 360 * (Math.PI / 180);
      const dist = 8 + ((seed + i * 17) % 15);
      const px = retrieveX + Math.cos(angle) * dist;
      const py = cloudY + Math.sin(angle) * dist * 0.6;
      const isNeighbor = i < 4;

      ctx.fillStyle = isNeighbor ? GREEN : DIM;
      ctx.globalAlpha = isNeighbor ? 0.7 + Math.sin(time * 4 + i) * 0.3 : 0.3;
      ctx.beginPath();
      ctx.arc(px, py, isNeighbor ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Status
  ctx.font = MONO;
  ctx.textAlign = 'center';
  const stageNames = ['querying', 'embedding', 'retrieving', 'generating'];
  const statusLabel = stageNames[Math.min(activeStage, 3)];
  ctx.fillStyle = stages[Math.min(activeStage, 3)].color;
  ctx.fillText(`rag.status → ${statusLabel}`, w / 2, h - 12);
}

/* ═══════════════════════════════════════════════
   MAIN COMPONENT — cycles between scenes
   ═══════════════════════════════════════════════ */

export default function CoreCanvas({ reduceMotion }) {
  const canvasRef = useRef(null);
  const [scene, setScene] = useState(0); // 0 = barge-in, 1 = RAG

  // Cycle scenes
  useEffect(() => {
    const id = setInterval(() => setScene((s) => (s + 1) % 2), CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let frameId;
    let w, h;
    const dpr = Math.min(window.devicePixelRatio, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    window.addEventListener('resize', resize);
    resize();

    const animate = (now) => {
      const time = now / 1000;
      ctx.clearRect(0, 0, w, h);

      if (scene === 0) {
        drawBargeIn(ctx, w, h, time);
      } else {
        drawRAG(ctx, w, h, time);
      }

      if (!reduceMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [reduceMotion, scene]);

  return <canvas id="core-canvas" ref={canvasRef} />;
}
