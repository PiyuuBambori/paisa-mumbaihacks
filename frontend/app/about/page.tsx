"use client";
import { useState } from "react";
import { askGemini } from "@/lib/api";

export default function Home() {
  const [q, setQ] = useState("");
  const [ans, setAns] = useState("");

  async function handleAsk() {
    const data = await askGemini(q);
    setAns(data.answer);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Paisa 💰</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Ask Gemini..."
        className="border p-2"
      />
      <button onClick={handleAsk} className="ml-2 px-4 py-2 bg-blue-500 text-white">
        Ask
      </button>
      <p className="mt-4">{ans}</p>
    </div>
  );
}
