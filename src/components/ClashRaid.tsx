'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/* ═══════════════════════════════════════════════
   Clash Raid — Easter Egg Mini-Game
   Trigger: type "attack" anywhere on the page
   Troops spawn and raid portfolio cards.
   ═══════════════════════════════════════════════ */

/* ── Types ── */

interface Troop {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  type: 'barbarian' | 'goblin' | 'archer';
  emoji: string;
  alive: boolean;
  wobble: number;
}

interface DamageNumber {
  id: number;
  x: number;
  y: number;
  value: number;
}

/* ── Troop Config ── */

const TROOP_DEFS: { type: Troop['type']; emoji: string; speed: number }[] = [
  { type: 'barbarian', emoji: '⚔️', speed: 2.2 },
  { type: 'goblin', emoji: '👺', speed: 3.0 },
  { type: 'archer', emoji: '🏹', speed: 1.8 },
];

const RAID_DURATION = 6000;
const TROOP_COUNT = 14;
const HIT_DISTANCE = 40;

/* ── Synthesised Battle Horn (Web Audio API) ── */

function playBattleHorn() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(350, ctx.currentTime + 0.4);
    osc.frequency.linearRampToValueAtTime(220, ctx.currentTime + 1.2);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  } catch { /* Audio not supported — silent fallback */ }
}

/* ── Helper: get target positions ── */

function getTargetElements(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('.noise'));
}

function getVisibleTargets(): { x: number; y: number; el: HTMLElement }[] {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  return getTargetElements()
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, el };
    })
    .filter((t) => t.x > -100 && t.x < vw + 100 && t.y > -100 && t.y < vh + 100);
}

/* ── Main Component ── */

export default function ClashRaid() {
  const [isRaiding, setIsRaiding] = useState(false);
  const [troops, setTroops] = useState<Troop[]>([]);
  const [damages, setDamages] = useState<DamageNumber[]>([]);
  const rafRef = useRef<number>(0);
  const troopsRef = useRef<Troop[]>([]);
  const dmgIdRef = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  /* ── Trigger: type "attack" anywhere ── */
  useEffect(() => {
    const target = 'attack';
    let buffer = '';
    let timer: ReturnType<typeof setTimeout>;

    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      buffer += e.key.toLowerCase();
      clearTimeout(timer);
      timer = setTimeout(() => { buffer = ''; }, 2000);

      if (buffer.includes(target)) {
        buffer = '';
        if (!isRaiding) startRaid();
      }
    };

    const handleCustom = () => { if (!isRaiding) startRaid(); };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('start-clash-raid', handleCustom);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('start-clash-raid', handleCustom);
      clearTimeout(timer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRaiding]);

  /* ── Spawn troops ── */
  const startRaid = useCallback(() => {
    setIsRaiding(true);
    playBattleHorn();

    const targets = getVisibleTargets();
    if (targets.length === 0) { setIsRaiding(false); return; }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const spawned: Troop[] = [];

    for (let i = 0; i < TROOP_COUNT; i++) {
      const def = TROOP_DEFS[i % TROOP_DEFS.length];
      const target = targets[Math.floor(Math.random() * targets.length)];
      spawned.push({
        id: i,
        x: Math.random() * vw,
        y: vh + 30 + Math.random() * 60,
        targetX: target.x,
        targetY: target.y,
        speed: def.speed + Math.random() * 0.8,
        type: def.type,
        emoji: def.emoji,
        alive: true,
        wobble: Math.random() * Math.PI * 2,
      });
    }

    troopsRef.current = spawned;
    setTroops([...spawned]);

    // Add raid class to body
    document.body.classList.add('clash-raiding');

    // Start animation loop
    const animate = () => {
      const current = troopsRef.current;
      let anyAlive = false;

      for (const troop of current) {
        if (!troop.alive) continue;
        anyAlive = true;

        const dx = troop.targetX - troop.x;
        const dy = troop.targetY - troop.y;
        const dist = Math.hypot(dx, dy);

        if (dist < HIT_DISTANCE) {
          // Hit!
          troop.alive = false;
          onTroopHit(troop);
        } else {
          troop.x += (dx / dist) * troop.speed;
          troop.y += (dy / dist) * troop.speed;
          // Goblins zigzag
          if (troop.type === 'goblin') {
            troop.wobble += 0.15;
            troop.x += Math.sin(troop.wobble) * 1.5;
          }
        }
      }

      troopsRef.current = current;
      setTroops([...current]);

      if (anyAlive) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    // Auto-end raid
    setTimeout(endRaid, RAID_DURATION);
  }, []);

  /* ── Troop hits a card ── */
  const onTroopHit = useCallback((troop: Troop) => {
    // Find the closest .noise element and shake it
    const targets = getTargetElements();
    let closest: HTMLElement | null = null;
    let minDist = Infinity;

    for (const el of targets) {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = Math.hypot(troop.targetX - cx, troop.targetY - cy);
      if (d < minDist) { minDist = d; closest = el; }
    }

    if (closest) {
      if (reducedMotion.current) {
        closest.classList.add('raid-pulse');
        setTimeout(() => closest!.classList.remove('raid-pulse'), 800);
      } else {
        closest.classList.add('raid-shake');
        setTimeout(() => closest!.classList.remove('raid-shake'), 600);
      }
    }

    // Spawn damage number
    const dmg = 50 + Math.floor(Math.random() * 200);
    const id = ++dmgIdRef.current;
    setDamages((prev) => [...prev, { id, x: troop.targetX, y: troop.targetY, value: dmg }]);
    setTimeout(() => {
      setDamages((prev) => prev.filter((d) => d.id !== id));
    }, 1000);
  }, []);

  /* ── End raid ── */
  const endRaid = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    troopsRef.current = [];
    setTroops([]);
    setDamages([]);
    document.body.classList.remove('clash-raiding');
    document.body.classList.add('raid-rebuild');
    setTimeout(() => {
      document.body.classList.remove('raid-rebuild');
      setIsRaiding(false);
    }, 1500);
  }, []);

  /* ── Cleanup on unmount ── */
  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      document.body.classList.remove('clash-raiding', 'raid-rebuild');
    };
  }, []);

  if (!isRaiding && troops.length === 0 && damages.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9980]" aria-hidden="true">
      {/* Troops */}
      {troops.map((t) =>
        t.alive ? (
          <div
            key={t.id}
            className="absolute text-2xl transition-none"
            style={{
              left: t.x - 14,
              top: t.y - 14,
              transform: `scaleX(${t.targetX > t.x ? 1 : -1})`,
              filter: 'drop-shadow(0 0 4px rgba(255,150,0,0.6))',
            }}
          >
            {t.emoji}
          </div>
        ) : null,
      )}

      {/* Damage Numbers */}
      {damages.map((d) => (
        <div
          key={d.id}
          className="raid-damage absolute font-mono text-sm font-black"
          style={{ left: d.x, top: d.y }}
        >
          -{d.value}
        </div>
      ))}
    </div>
  );
}
