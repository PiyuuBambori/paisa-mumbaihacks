"use client";
import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget({
  symbol = "NASDAQ:AAPL",
  containerHeight = "400px",
  containerWidth = "700px",
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;

    script.innerHTML = `
    {
      "symbol": "${symbol}",
      "interval": "1",
      "timezone": "Etc/UTC",
      "theme": "dark",
      "style": "1",
      "locale": "en",
      "hide_side_toolbar": false,
      "allow_symbol_change": true,
      "backgroundColor": "#0F0F0F",
      "gridColor": "rgba(255,255,255,0.05)",
      "width": "100%",
      "height": "100%"
    }`;

    containerRef.current.appendChild(script);
  }, [symbol]);

  return (
    <div
      style={{
        width: containerWidth,
        height: containerHeight,
        borderRadius: "22px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
      }}
    >
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />

      {/* Force iframe inside TradingView to stretch full height */}
      <style jsx>{`
        .tradingview-widget-container iframe {
          width: 100% !important;
          height: 100% !important;
          min-height: ${typeof containerHeight === "number" ? containerHeight + "px" : containerHeight} !important;
          display: block !important;
        }
      `}</style>
    </div>
  );
}

export default memo(TradingViewWidget);
