// TradingViewWidget.jsx
"use client";

import React, { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    // 🧹 Remove any existing widgets (prevents duplication)
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    // 🆕 Create widget script
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-screener.js";
    script.async = true;

    script.innerHTML = `
      {
        "defaultColumn": "overview",
        "screener_type": "crypto_mkt",
        "displayCurrency": "USD",
        "colorTheme": "dark",
        "isTransparent": false,
        "locale": "en",
        "width": "100%",
        "height": 550
      }
    `;

    container.appendChild(script);

    // 🧹 Cleanup (fixes React Strict Mode double render)
    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  return (
    <div
      className="tradingview-widget-container"
      ref={containerRef}
      style={{ width: "100%", height: "550px" }}
    >
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidget);
