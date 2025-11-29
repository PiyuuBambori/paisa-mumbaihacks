import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

export default function MainStocks() {
  const [stockValue, setStockValue] = useState(16073.49);
  const [growth, setGrowth] = useState(9.3);
  const [data, setData] = useState<number[]>([]);

  // mock Zerodha API data for now
  useEffect(() => {
    const dummyData = Array.from({ length: 12 }, () => 15000 + Math.random() * 2000);
    setData(dummyData);
  }, []);

  return (
    <div className="bg-transparent text-white rounded-3xl shadow-md p-4 flex flex-col justify-between w-full h-full">
      <div className="flex justify-between items-start">
        <TrendingUp size={18} className="text-red-400" />
        <span className="text-lg font-semibold text-red-500">${stockValue.toLocaleString()}</span>
      </div>

      {/* Line chart mock (replace later with real data) */}
      <div className="h-20 w-full relative my-2">
        <svg viewBox="0 0 100 40" className="w-full h-full">
          <polyline
            fill="none"
            stroke="#f87171"
            strokeWidth="2"
            points={data.map((v, i) => `${(i / (data.length - 1)) * 100},${40 - (v / 17000) * 40}`).join(" ")}
          />
        </svg>
      </div>

      <div className="flex justify-between items-center mt-1">
        <div>
          <p className="font-semibold">Main Stocks</p>
          <p className="text-sm text-gray-500">Extended & Limited</p>
        </div>
        <div className="bg-red-50 text-red-500 text-sm font-medium px-3 py-1 rounded-full">
          +{growth}%
        </div>
      </div>
    </div>
  );
}
