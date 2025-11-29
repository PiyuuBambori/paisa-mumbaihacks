// TradingViewWidget.jsx
"use client";

import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    // 🧹 REMOVE ANY PREVIOUS WIDGETS (fixes double ticker)
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // 🆕 Inject tradingview widget
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;

    script.innerHTML = `
      {
        "symbols": [
          { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin" },
          { "proName": "BITSTAMP:ETHUSD", "title": "Ethereum" },
          { "proName": "BITSTAMP:BTCUSD", "title": "Bitcoin to Dollar" }
        ],
        "colorTheme": "dark",
        "locale": "en",
        "isTransparent": false,
        "showSymbolLogo": true,
        "displayMode": "adaptive"
      }
    `;

    container.appendChild(script);

    // 🧹 CLEANUP ON UNMOUNT (Needed for Next.js dev mode)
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
