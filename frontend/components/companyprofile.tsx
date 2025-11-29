"use client";

import React, { useEffect, useRef, memo } from "react";

interface Props {
  symbol: string;
  width?: number;
  height?: number;
}

function TradingViewWidget({ symbol, width = 650, height = 350 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget if symbol changes
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-profile.js";
    script.type = "text/javascript";
    script.async = true;

    script.innerHTML = JSON.stringify(
      {
        symbol: symbol.toUpperCase(),
        colorTheme: "dark",
        isTransparent: false,
        locale: "en",
        width,
        height,
      },
      null,
      2
    );

    containerRef.current.appendChild(script);
  }, [symbol]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidget);
