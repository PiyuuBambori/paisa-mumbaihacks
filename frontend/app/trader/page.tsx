"use client";

import Chart from "@/components/tradingview";
import React, { useEffect, useState } from "react";
import Card2 from "@/components/card2";
import Section1 from "@/components/section1";
import MainDiv from "@/components/maindiv";
import List from "@/components/hotlist";
import Ticker from "@/components/ticker";
import SearchBar from "@/components/searchbart";

// ---------- TYPES ----------
type StockItem = {
  symbol: string;
  quantity: number;
  buy_price: number;
  current_price: number;
  profit: number;
};

type StockData = {
  username: string;
  total_profit: number;
  portfolio: StockItem[];
};

// ---------- API CALLS ----------
async function getStocks(): Promise<StockData | null> {
  const res = await fetch("http://localhost:5000/api/trader/stocks");
  const json = await res.json();
  return json.data || null;
}

async function buyStock(symbol: string, quantity: number, price: number) {
  return fetch("http://localhost:5000/api/trader/stocks/buy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symbol, quantity, price }),
  });
}

async function sellStock(symbol: string, quantity: number, price: number) {
  return fetch("http://localhost:5000/api/trader/stocks/sell", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symbol, quantity, price }),
  });
}

// ---------- STOCK CARD ----------
function StockCard() {
  const [data, setData] = useState<StockData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showOverlay, setShowOverlay] = useState(false);
const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");


  const loadStocks = async () => {
    setLoading(true);
    const d = await getStocks();
    setData(d);
    setLoading(false);
  };

  useEffect(() => {
    loadStocks();
  }, []);

  const handleBuy = async (symbol: string) => {
    await buyStock(symbol, 1, 200);
    loadStocks();
  };

  const handleSell = async (symbol: string) => {
    await sellStock(symbol, 1, 210);
    loadStocks();
  };

  if (loading) return <p className="text-gray-400">Loading...</p>;
  if (!data) return <p className="text-gray-400">No portfolio.</p>;

  return (
    <div className="w-full p-4 flex flex-col gap-4">

      <div className="flex justify-between">
        <h2 className="text-lg font-semibold text-white">{data.username}</h2>
        <p className="text-lg font-bold text-green-400">₹ {data.total_profit}</p>
      </div>

      <div className="flex flex-col gap-3">
        {data.portfolio.map((item, index) => (
          <div
            key={index}
            className="p-3 bg-transparent flex justify-between"
          >
            <div className="flex flex-col">
              <p className="text-white font-medium">{item.symbol}</p>
              <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
              <p className="text-gray-400 text-sm">
                Profit:{" "}
                <span
                  className={
                    item.profit >= 0 ? "text-green-400" : "text-red-400"
                  }
                >
                  ₹ {item.profit}
                </span>
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleBuy(item.symbol)}
                className="px-6 py-1 bg-green-500 text-black rounded-md text-sm"
              >
                Buy
              </button>
              <button
                onClick={() => handleSell(item.symbol)}
                className="px-6 py-1 bg-red-500 text-black rounded-md text-sm"
              >
                Sell
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- MAIN PAGE ----------
export default function trader(){
 const [summary, setSummary] = useState<string>("Loading market analysis...");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await fetch("http://localhost:5000/market/summary");
        const data = await res.json();
        setSummary(data.summary || "No market data available.");
      } catch (err) {
        setSummary("Failed to load market summary.");
      }
      setLoading(false);
    };

    fetchSummary();
  }, []);

     const [score, setScore] = useState<number | null>(null);
  const [explanation, setExplanation] = useState<string>("Analyzing portfolio...");
  

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/portfolio/analyse");
        const data = await res.json();
        setScore(data.score);
        setExplanation(data.explanation);
      } catch {
        setExplanation("Failed to analyze portfolio.");
      }
      setLoading(false);
    };
    load();
  }, []);
  return (
    <MainDiv>
      <Ticker />
      <SearchBar />
      <Section1>
        <Card2 containerHeight="400px" containerWidth="700px">
          <Chart symbol="AAPL" containerHeight="400px" containerWidth="650px" />
        </Card2>
        <Card2 containerHeight="400px" containerWidth="700px">
          <div className="w-full p-4 flex flex-col gap-3">
      <h2 className="wallet-heading-font text-4xl">How's the Market?</h2>

      <div className="wallet-body-font text-3xl">
        {loading ? "Analyzing market trends..." : summary}
      </div>
    </div>

        </Card2>
      </Section1>

      <Section1>
        <Card2 containerHeight="500px" containerWidth="450px">
          <List  />
        </Card2>

        <Card2 containerHeight="500px" containerWidth="650px">
          <StockCard />
        </Card2>
        <Card2 containerHeight="500px" containerWidth="450px">
        <div className="w-full p-4 flex flex-col gap-3">
      <h2 className="wallet-heading-font text-2xl">Portfolio Analyzer</h2>

      <div className="wallet-body-font">
        Score: {loading ? "..." : score}
      </div>

      <div className="bg-transparent wallet-body-font">
        {loading ? "Getting insights from AI..." : explanation}
      </div>
    </div>
        </Card2>
      </Section1>
    </MainDiv>
  );
}
