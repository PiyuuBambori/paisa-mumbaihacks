"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import CredCard, { WalletCard } from "@/components/cc";

export default function CredStack({ cards }: { cards: WalletCard[] }) {
  const [stack, setStack] = useState(cards);

  const bringToTop = (index: number) => {
    let clone = [...stack];
    const [selected] = clone.splice(index, 1);
    clone.push(selected);
    setStack(clone);
  };

  return (
    <div className="relative w-[420px] h-[260px]">
      {stack.map((card, index) => (
        <motion.div
          key={card.id}
          className="absolute inset-0 cursor-pointer"
          onClick={() => bringToTop(index)}
          animate={{
            rotateZ: (stack.length - index - 1) * 4,
            scale: 1 + index * 0.04 - stack.length * 0.04,
            y: index * -4,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          <CredCard card={card} />
        </motion.div>
      ))}
    </div>
  );
}
