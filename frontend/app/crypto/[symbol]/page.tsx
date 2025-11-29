"use client";

import { useParams } from "next/navigation";
import MainDiv from "@/components/maindiv";
import Section1 from "@/components/section1";
import Section2 from "@/components/section2";
import Card2 from "@/components/card2";
import TradingViewChart from "@/components/tradingview";
import TradingViewWidgetSymbolInfo from "@/components/symbol";
import TradingViewTechnical from "@/components/technicalanalysis";

export default function CryptoSymbolPage() {
  const params = useParams();
  const symbol = (params.symbol as string).toUpperCase();

  return (
    <MainDiv>
      <Section1>
        {/* LEFT COLUMN */}
        <Section2>
          <Card2 containerHeight="500px" containerWidth="750px">
            <TradingViewWidgetSymbolInfo symbol={symbol} />

            <TradingViewChart
              symbol={symbol}
              containerHeight="400px"
              containerWidth="700px"
            />
          </Card2>
        </Section2>

        {/* RIGHT COLUMN */}
        <Section2>
          <Card2 containerHeight="500px" containerWidth="700px">
            <TradingViewTechnical symbol={symbol} />
          </Card2>
        </Section2>
      </Section1>
    </MainDiv>
  );
}
