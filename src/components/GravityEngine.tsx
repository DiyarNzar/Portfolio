'use client';

import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { useGravity } from './GravityContext';

/* ═══════════════════════════════════════════════
   Gravity Engine — Matter.js Physics Simulation
   Targets all .gravity-node DOM elements.
   ═══════════════════════════════════════════════ */

interface NodeMeta {
  el: HTMLElement;
  body: Matter.Body;
  origRect: DOMRect;
  origStyle: { position: string; zIndex: string; transform: string; transition: string };
}

const WALL_T = 60; // wall thickness

export default function GravityEngine() {
  const { isGravityActive, deactivateGravity } = useGravity();
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const rafRef = useRef<number>(0);
  const nodesRef = useRef<NodeMeta[]>([]);
  const mouseConstraintRef = useRef<Matter.MouseConstraint | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  /* ── Activate ── */
  useEffect(() => {
    if (!isGravityActive) return;

    const { Engine, World, Bodies, Runner, Mouse, MouseConstraint, Events } = Matter;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 1. Create engine
    const engine = Engine.create({ gravity: { x: 0, y: 1.2, scale: 0.001 } });
    engineRef.current = engine;

    // 2. Discover .gravity-node elements
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.gravity-node'));
    if (elements.length === 0) {
      deactivateGravity();
      return;
    }

    const nodes: NodeMeta[] = elements.map((el) => {
      const rect = el.getBoundingClientRect();
      const body = Bodies.rectangle(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        rect.width,
        rect.height,
        {
          restitution: 0.4,
          friction: 0.3,
          frictionAir: 0.01,
          density: 0.002,
        },
      );

      const origStyle = {
        position: el.style.position,
        zIndex: el.style.zIndex,
        transform: el.style.transform,
        transition: el.style.transition,
      };

      // Detach from flow
      el.style.position = 'fixed';
      el.style.zIndex = '9970';
      el.style.left = `${rect.left}px`;
      el.style.top = `${rect.top}px`;
      el.style.width = `${rect.width}px`;
      el.style.height = `${rect.height}px`;
      el.style.margin = '0';
      el.style.transition = 'none';
      el.style.willChange = 'transform';

      return { el, body, origRect: rect, origStyle };
    });

    nodesRef.current = nodes;

    // 3. Boundary walls
    const walls = [
      Bodies.rectangle(vw / 2, vh + WALL_T / 2, vw + 200, WALL_T, { isStatic: true }), // ground
      Bodies.rectangle(-WALL_T / 2, vh / 2, WALL_T, vh * 3, { isStatic: true }),         // left
      Bodies.rectangle(vw + WALL_T / 2, vh / 2, WALL_T, vh * 3, { isStatic: true }),     // right
    ];

    // 4. Add bodies to world
    World.add(engine.world, [...nodes.map((n) => n.body), ...walls]);

    // 5. Mouse constraint for drag interaction
    if (canvasRef.current) {
      const mouse = Mouse.create(canvasRef.current);
      // Prevent scroll interference
      mouse.element.removeEventListener('mousewheel', (mouse as any).mousewheel);
      mouse.element.removeEventListener('DOMMouseScroll', (mouse as any).mousewheel);

      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.2,
          render: { visible: false },
        },
      });

      // Only constrain gravity-node bodies
      Events.on(mc, 'startdrag', (e: any) => {
        const dragBody = e.body as Matter.Body;
        const isNode = nodes.some((n) => n.body === dragBody);
        if (!isNode) {
          // Remove constraint for non-node bodies
          mc.body = null as any;
        }
      });

      World.add(engine.world, mc);
      mouseConstraintRef.current = mc;
    }

    // 6. Start runner
    const runner = Runner.create();
    Runner.run(runner, engine);
    runnerRef.current = runner;

    // 7. rAF sync loop — update DOM transforms
    const sync = () => {
      for (const node of nodesRef.current) {
        const { body, origRect } = node;
        const dx = body.position.x - (origRect.left + origRect.width / 2);
        const dy = body.position.y - (origRect.top + origRect.height / 2);
        node.el.style.transform = `translate(${dx}px, ${dy}px) rotate(${body.angle}rad)`;
      }
      rafRef.current = requestAnimationFrame(sync);
    };
    rafRef.current = requestAnimationFrame(sync);

    // Cleanup
    return () => {
      cancelAnimationFrame(rafRef.current);
      Runner.stop(runner);
      World.clear(engine.world, false);
      Engine.clear(engine);
      engineRef.current = null;
      runnerRef.current = null;
      mouseConstraintRef.current = null;

      // Restore original styles
      for (const node of nodesRef.current) {
        node.el.style.position = node.origStyle.position;
        node.el.style.zIndex = node.origStyle.zIndex;
        node.el.style.transform = node.origStyle.transform;
        node.el.style.transition = node.origStyle.transition;
        node.el.style.left = '';
        node.el.style.top = '';
        node.el.style.width = '';
        node.el.style.height = '';
        node.el.style.margin = '';
        node.el.style.willChange = '';
      }
      nodesRef.current = [];
    };
  }, [isGravityActive, deactivateGravity]);

  if (!isGravityActive) return null;

  return (
    <div
      ref={canvasRef}
      className="pointer-events-auto fixed inset-0 z-[9969]"
      style={{ touchAction: 'none' }}
      aria-hidden="true"
    />
  );
}
