"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-black text-white">

      {/* GLOWING BORDER BOX */}
      <div
        className="
          relative flex items-center justify-center
          backdrop-blur-xl
        "
      >
        {/* CENTERED TITLE */}
        <h1 className="wallet-heading-font text-9xl mt-50 mb-90">
          PAISA
        </h1>
      </div>

      {/* CARDS SECTION */}
      <div className="flex gap-10">
        
        {/* TRADE CARD */}
        <Link href="/trader">
          <div
            className="
              w-[250px] h-[150px]
              rounded-3xl
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              flex flex-col items-center justify-center
              hover:bg-white/10
              cursor-pointer
              transition-all
              shadow-[0_0_30px_rgba(255,255,255,0.1)]
            "
          >
            <h2 className="text-2xl font-bold text-white">Trade</h2>
            <p className="text-sm mt-2 text-gray-300">Stocks & Market</p>
          </div>
        </Link>

        {/* CRYPTO CARD */}
        <Link href="/crypto">
          <div
            className="
              w-[250px] h-[150px]
              rounded-3xl
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              flex flex-col items-center justify-center
              hover:bg-white/10
              cursor-pointer
              transition-all
              shadow-[0_0_30px_rgba(255,255,255,0.1)]
            "
          >
            <h2 className="text-2xl font-bold text-white">Crypto</h2>
            <p className="text-sm mt-2 text-gray-300">Digital Assets</p>
          </div>
        </Link>

      </div>

      {/* FOOTER */}
      <p className="wallet-body-font text-xl mt-16 text-gray-400">
        Built with ❤️ by Team Roko at Mumbai Hacks
      </p>
    </div>
  );
}
