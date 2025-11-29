"use client";

import React, { useEffect, useRef, memo } from "react";

interface Props {
  symbol: string;
  width?: number;
  height?: number;
}

function TradingViewTechnical({
  symbol,
  width = 650,
  height = 450,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear existing widget on symbol change
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.type = "text/javascript";
    script.async = true;

    script.innerHTML = JSON.stringify(
      {
        colorTheme: "dark",
        displayMode: "single",
        isTransparent: false,
        locale: "en",
        interval: "1m",
        disableInterval: false,
        width: width,
        height: height,
        symbol: symbol.toUpperCase(),
        showIntervalTabs: true,
      },
      null,
      2
    );

    containerRef.current.appendChild(script);
  }, [symbol, width, height]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewTechnical);
