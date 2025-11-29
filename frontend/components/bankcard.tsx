"use client";

import React from "react";
import Image from "next/image";
import "./bankcard.css";

interface BankCardProps {
  cardName: string;       // e.g. "Visa", "MasterCard", "SBI", "HDFC"
  cardNumber: string;     // e.g. "1234 5678 9012 3456"
  expiry: string;         // e.g. "12/27"
  holderName: string;     // e.g. "Soham G"
}

const BankCard: React.FC<BankCardProps> = ({
  cardName,
  cardNumber,
  expiry,
  holderName,
}) => {
  // Dynamically select background image based on card name
  const bgImage = `/media/${cardName.toLowerCase()}.png`; // e.g. /media/visa.jpg

  return (
    <div className="bank-card">
      <Image
        src={bgImage}
        alt={`${cardName} card`}
        fill
        className="bank-card-bg"
      />
      <div className="bank-card-overlay">
        <div className="bank-card-top">
          <p className="bank-card-name">{cardName}</p>
        </div>
        <div className="bank-card-number">{cardNumber}</div>
        <div className="bank-card-bottom">
          <p className="bank-card-holder">{holderName}</p>
          <p className="bank-card-expiry">{expiry}</p>
        </div>
      </div>
    </div>
  );
};

export default BankCard;
