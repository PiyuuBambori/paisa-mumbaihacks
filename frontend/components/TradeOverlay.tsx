"use client";
import { useState } from "react";

interface Props {
  symbol: string;
  mode: "buy" | "sell";
  endpoint: string;
  onClose: () => void;
}

export default function TradeOverlay({ symbol, mode, endpoint, onClose }: Props) {
  const [quantity, setQuantity] = useState<number>(1);
  const [price, setPrice] = useState<number | "">("");

  const submit = async () => {
    if (!price) return;

    await fetch(`http://localhost:5000${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol, quantity, price }),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
      <div
        className="
          bg-[#111] text-white
          p-6 w-[380px]
          rounded-2xl
          border border-white/10
          shadow-[0_0_30px_rgba(0,0,0,0.5)]
          flex flex-col gap-5
        "
      >
        <h2 className="text-2xl font-bold mb-2">
          {mode === "buy" ? "Buy" : "Sell"} {symbol}
        </h2>

        {/* Quantity */}
        <div className="flex flex-col">
          <label className="text-gray-300 text-sm">Quantity</label>
          <input
            type="number"
            className="mt-1 p-2 rounded bg-[#222] border border-white/10"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        {/* Price */}
        <div className="flex flex-col">
          <label className="text-gray-300 text-sm">Price</label>
          <input
            type="number"
            className="mt-1 p-2 rounded bg-[#222] border border-white/10"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          <button
            onClick={submit}
            className={`
              px-5 py-2 rounded-xl font-bold 
              ${mode === "buy" 
                ? "bg-green-500 text-black hover:bg-green-400" 
                : "bg-red-500 text-black hover:bg-red-400"
              }
            `}
          >
            {mode === "buy" ? "Buy" : "Sell"}
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gray-500 hover:bg-gray-400 text-white font-bold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
