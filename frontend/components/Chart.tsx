"use client";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function MarketGraph({ symbol = "RELIANCE.NS" }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/market/chart?symbol=${symbol}`)
      .then(res => res.json())
      .then(setData);
  }, [symbol]);

  return (
    <div className="p-4 glass-card rounded-2xl text-white">
      <h2 className="text-lg font-semibold mb-3">{symbol} Market Trend</h2>

      <ResponsiveContainer width="100%" height={"300px"}>
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="time" hide />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#FFD75A"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
