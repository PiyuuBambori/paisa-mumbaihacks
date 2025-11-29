"use client";

import { useEffect, useState } from "react";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Card2 from "@/components/card2";
import CryptoSearchBar from "@/components/searchbarc";
import TradingViewWidget from "@/components/tradingview";
import Ticker from "@/components/tickerc";
import Market from "@/components/cryptomarket";
import TradeOverlay from "@/components/TradeOverlay";

export default function Crypto() {
  const DEFAULT_SYMBOL = "BTCUSD"; // <--- DEFAULT SYMBOL HERE

  const [explanation, setExplanation] = useState("Analyzing portfolio...");
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState("Loading crypto analysis...");
  const [showOverlay, setShowOverlay] = useState(false);
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");

  // ---- FETCH CRYPTO SUMMARY ----
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await fetch("http://localhost:5000/crypto/summary");
        const data = await res.json();
        setSummary(data.summary || "No crypto data available.");
      } catch (err) {
        setSummary("Failed to load crypto summary.");
      }
      setLoading(false);
    };

    fetchSummary();
  }, []);

  // ---- FETCH CRYPTO PORTFOLIO AI EXPLANATION ----
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/crypto/portfolio/analyse");
        const data = await res.json();
        setExplanation(data.explanation);
      } catch {
        setExplanation("Unable to analyze crypto portfolio.");
      }
      setLoading(false);
    };

    load();
  }, []);

  return (
    <MainDiv>
      <Ticker />

      {/* 🔍 Search */}
      <CryptoSearchBar />

      <Section1>
        {/* TradingView Chart */}
        <Card2 containerHeight="400px" containerWidth="700px">
          <TradingViewWidget
            symbol={DEFAULT_SYMBOL}
            containerHeight="400px"
            containerWidth="650px"
          />
        </Card2>

        {/* Crypto Market Summary */}
        <Card2 containerHeight="400px" containerWidth="700px">
          <div className="w-full p-4 flex flex-col gap-3">
            <h2 className="wallet-heading-font text-4xl">How's Crypto Today?</h2>

            <div className="wallet-body-font text-3xl">
              {loading ? "Analyzing market trends..." : summary}
            </div>
          </div>
        </Card2>
      </Section1>

      <Section1>
        {/* Widget: Market Overview */}
        <Card2 containerHeight="600px" containerWidth="900px">
          <Market />
        </Card2>

        {/* AI Portfolio Analyzer */}
        <Card2 containerHeight="600px" containerWidth="550px">
          <div className="w-full p-4 flex flex-col gap-3">
            <h2 className="wallet-heading-font text-3xl">
              Crypto Portfolio Analyzer
            </h2>

            <div className="bg-transparent wallet-body-font text-2xl">
              {loading ? "Analyzing with AI..." : explanation}
            </div>
          </div>
        </Card2>
      </Section1>

      {/* Floating Buy/Sell Overlay */}
      {showOverlay && (
        <TradeOverlay
          symbol={DEFAULT_SYMBOL}          // <--- USING DEFAULT SYMBOL
          mode={tradeMode}
          endpoint={`/crypto/${tradeMode}`} // <--- SENDS BUY/SELL TO BACKEND
          onClose={() => setShowOverlay(false)}
        />
      )}
    </MainDiv>
  );
}
