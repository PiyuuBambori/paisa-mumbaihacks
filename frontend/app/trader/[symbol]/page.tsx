"use client";

import { useParams } from "next/navigation";
import Chart from "@/components/tradingview";
import Card2 from "@/components/card2";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Section2 from "@/components/section2";
import Symbol from "@/components/symbol";
import TradeOverlay from "@/components/TradeOverlay";
import Companyprofile from "@/components/companyprofile";
import Technicalanalysis from "@/components/technicalanalysis";
import { useState } from "react";
import FixedTradeBar from "@/components/FixTradeBar";

export default function SymbolPage() {
  const params = useParams();
  const symbol = (params.symbol as string).toUpperCase();

  const [showOverlay, setShowOverlay] = useState(false);
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");

  return (
    <MainDiv>
      <Section2>
        <Section1>

          {/* LEFT SIDE: SYMBOL + CHART */}
          <Card2 containerHeight="600px" containerWidth="750px">
            <Section2>
              <Symbol symbol={symbol} />
              <Chart symbol={symbol} />
            </Section2>
          </Card2>

          {/* RIGHT SIDE: PROFILE + TECHNICAL ANALYSIS */}
          <Card2 containerHeight="800px" containerWidth="700px">
            <Companyprofile symbol={symbol} />
            <Technicalanalysis symbol={symbol} />
          </Card2>

        </Section1>
      </Section2>

      {/* ⭐ FIXED FLOATING BUY/SELL BAR ⭐ */}
      <FixedTradeBar
        onBuy={() => {
          setTradeMode("buy");
          setShowOverlay(true);
        }}
        onSell={() => {
          setTradeMode("sell");
          setShowOverlay(true);
        }}
      />

      {/* 🔥 Dark Overlay Modal */}
      {showOverlay && (
        <TradeOverlay
          symbol={symbol}
          mode={tradeMode}
          endpoint={`/api/trader/stocks/${tradeMode}`}
          onClose={() => setShowOverlay(false)}
        />
      )}
    </MainDiv>
  );
}
