"use client";

import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    // 🧹 CLEAN OLD WIDGET (PREVENT DOUBLE INJECTION)
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // 🆕 Inject Script
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;

    script.innerHTML = `
      {
        "symbols": [
          { "proName": "NSE:TCS1!", "title": "TCS" },
          { "proName": "FX_IDC:USDINR", "title": "INR to USD" },
          { "proName": "NSE:NIFTY", "title": "Nifty" },
          { "proName": "NSE:TOP100CASE", "title": "Top 100" },
          { "proName": "NASDAQ:AAPL", "title": "Apple" }
        ],
        "colorTheme": "dark",
        "locale": "en",
        "isTransparent": false,
        "showSymbolLogo": true,
        "displayMode": "adaptive"
      }
    `;

    container.appendChild(script);

    // 🧹 CLEANUP ON UNMOUNT (React StrictMode fix)
    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container"
      style={{ width: "100%", height: "46px" }}
    >
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidget);
