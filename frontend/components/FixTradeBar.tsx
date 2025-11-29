"use client";

interface Props {
  onBuy: () => void;
  onSell: () => void;
}

export default function FixedTradeBar({ onBuy, onSell }: Props) {
  return (
    <div
      className="
        fixed bottom-6 left-1/2 -translate-x-1/2
        px-10 py-4
        flex items-center justify-center gap-10
        rounded-3xl
        bg-white/10 backdrop-blur-xl
        border border-white/20
        shadow-[0_0_25px_rgba(255,255,255,0.15)]
        z-40
      "
      style={{
        boxShadow:
          "0px 12px 30px rgba(255,255,255,0.18), inset 0px 0px 30px rgba(255,255,255,0.08)",
      }}
    >
      {/* BUY BUTTON */}
      <button
        onClick={onBuy}
        className="
          bg-white text-black
          px-8 py-2
          font-bold 
          text-lg
          rounded-xl
          hover:bg-gray-200 
          transition
        "
      >
        Buy
      </button>

      {/* SELL BUTTON */}
      <button
        onClick={onSell}
        className="
          bg-white text-black
          px-8 py-2
          font-bold 
          text-lg
          rounded-xl
          hover:bg-gray-200 
          transition
        "
      >
        Sell
      </button>
    </div>
  );
}
