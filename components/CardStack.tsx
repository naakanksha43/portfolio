"use client";

import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface CardData {
  id: number;
  tag: string;
  title: string;
  body: string;
}

const initialCards: CardData[] = [
  {
    id: 0,
    tag: "01",
    title: "Component-minded",
    body: "I think in reusable, config-driven UI, not one-off screens.",
  },
  {
    id: 1,
    tag: "02",
    title: "Full-stack by trade",
    body: "Java and Spring Boot on the backend, React and Next.js on the frontend.",
  },
  {
    id: 2,
    tag: "03",
    title: "Detail-obsessed",
    body: "Smooth motion, clean states, and the small things most people skip.",
  },
  {
    id: 3,
    tag: "04",
    title: "Always building",
    body: "Currently deep in DSA, Java internals, and system design.",
  },
];

const SWIPE_THRESHOLD = 90;

export default function CardStack() {
  const [order, setOrder] = useState<CardData[]>(initialCards);

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
    }
  };

  const resetOrder = () => setOrder(initialCards);

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2.5 mb-4">
        <p className="font-mono text-[11px] text-text-muted">
          drag a card to see the next one
        </p>
        <button
          onClick={resetOrder}
          aria-label="Reset card order"
          className="w-[22px] h-[22px] flex items-center justify-center rounded-md border border-border-strong text-text-muted hover:text-teal hover:border-teal transition-colors duration-300"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="relative h-[190px] w-[320px] max-w-full touch-none">
        <AnimatePresence initial={false}>
          {order.map((card, pos) => {
            const offset = pos * 8;
            const scale = 1 - pos * 0.04;
            const rotate = pos === 0 ? 0 : pos * -1.5;
            return (
              <motion.div
                key={card.id}
                drag={pos === 0 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={pos === 0 ? handleDragEnd : undefined}
                initial={{
                  opacity: 0,
                  x: pos % 2 === 0 ? -14 : 14,
                  y: -34,
                  rotate: pos % 2 === 0 ? -6 : 6,
                  scale: 0.94,
                }}
                animate={{
                  opacity: 1,
                  x: offset,
                  y: offset,
                  rotate,
                  scale,
                }}
                exit={{
                  opacity: 0,
                  x: 500,
                  rotate: 30,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                }}
                transition={{
                  duration: 0.75,
                  ease: [0.34, 1.56, 0.64, 1],
                  delay: pos * 0.07,
                }}
                style={{ zIndex: order.length - pos }}
                className="absolute top-0 left-0 w-[280px] h-[170px] bg-surface border border-border rounded-card p-[22px] shadow-[0_12px_30px_rgba(0,0,0,0.25)] cursor-grab active:cursor-grabbing"
              >
                <p className="font-mono text-[11px] text-teal mb-2.5">{card.tag}</p>
                <h3 className="font-display font-semibold text-base mb-2">{card.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{card.body}</p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
