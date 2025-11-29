"use client";
import Link from "next/link";

export default function InvestPrompt() {
  return (
    <div className="bg-transparent text-white rounded-3xl shadow-md p-6 w-full h-full flex flex-col justify-between">


      <h3 className="text-lg font-semibold mb-1">Want to  <Link
          href="/trader"
          className="text-blue-500 text-lg"
        >
          Trade
        </Link>?</h3>
      <h3 className="text-lg font-semibold mb-6">Want to do <Link
          href="/crypto"
          className="text-blue-500 text-lg"
        >
          Crypto
        </Link> ?</h3>
    </div>
  );
}
