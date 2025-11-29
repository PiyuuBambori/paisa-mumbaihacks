"use client";

import { motion, useMotionValue } from "motion/react";
import React, { useMemo, useState } from "react";

type StackProps = {
  /** Prebuilt card nodes (e.g., TiltedCard components) */
  items: React.ReactNode[];
  /** px */
  width?: number;
  /** px */
  height?: number;
  /** how far to drag (px) to cycle */
  sensitivity?: number;
  /** add a tiny random rotate to the deck on mount */
  randomRotation?: boolean;
};

export default function Stack({
  items,
  width = 320,
  height = 200,
  sensitivity = 120,
  randomRotation = true,
}: StackProps) {
  const [index, setIndex] = useState(0);
  const count = items.length;

  // small random rotation per card (computed once)
  const rot = useMemo(
    () =>
      Array.from({ length: count }, () =>
        randomRotation ? (Math.random() * 6 - 3) : 0
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count, randomRotation]
  );

  // bring next card to front
  const next = () => setIndex((i) => (i + 1) % count);
  // bring last card to front (swipe back)
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  return (
    <div
      className="relative select-none"
      style={{ width, height, perspective: 600 }}
    >
      {count === 0 ? (
        <div className="w-full h-full grid place-items-center text-sm text-white/60">
          No cards
        </div>
      ) : (
        // Render a stacked deck: [top, below, ...]
        Array.from({ length: count }).map((_, layer) => {
          // layer 0 = topmost, layer 1 = below, ...
          const idx = (index + layer) % count;
          const z = count - layer; // higher zIndex on top
          const scale = 1 - layer * 0.05;
          const translateY = layer * 10;

          // Only top card is draggable / interactive
          const draggable = layer === 0;
          const x = useMotionValue(0);
          const y = useMotionValue(0);

          const onDragEnd = (_: any, info: { offset: { x: number; y: number } }) => {
            const mag = Math.hypot(info.offset.x, info.offset.y);
            if (mag > sensitivity) {
              next();
            } else {
              x.set(0);
              y.set(0);
            }
          };

          return (
            <motion.div
              key={idx}
              className="absolute inset-0"
              style={{ zIndex: z }}
              animate={{
                rotateZ: rot[idx] + layer * 3,
                scale,
                y: translateY,
                transformOrigin: "90% 90%",
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <motion.div
                className="w-full h-full"
                drag={draggable}
                dragElastic={0.6}
                dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
                style={{ x, y }}
                whileTap={draggable ? { cursor: "grabbing" } : {}}
                onDragEnd={draggable ? onDragEnd : undefined}
                onDoubleClick={draggable ? next : undefined}
              >
                {items[idx]}
              </motion.div>
            </motion.div>
          );
        })
      )}

      {/* Optional small controls */}
      {count > 1 && (
        <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-3 text-xs text-white/70">
          <button
            onClick={prev}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/15"
          >
            Back
          </button>
          <button
            onClick={next}
            className="px-2 py-1 rounded bg-white/10 hover:bg-white/15"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
