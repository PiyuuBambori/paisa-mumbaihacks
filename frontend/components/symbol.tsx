"use client";

import React, { useEffect, useRef, memo } from "react";

interface Props {
  symbol: string;
  width?: number | string;
}

function TradingViewWidgetSymbolInfo({ symbol, width = 700 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget
    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js";
    script.type = "text/javascript";
    script.async = true;

    script.innerHTML = JSON.stringify(
      {
        symbol: symbol.toUpperCase(),
        colorTheme: "dark",
        isTransparent: false,
        locale: "en",
        width: width,
        height: 100,
      },
      null,
      2
    );

    containerRef.current.appendChild(script);
  }, [symbol, width]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidgetSymbolInfo);
