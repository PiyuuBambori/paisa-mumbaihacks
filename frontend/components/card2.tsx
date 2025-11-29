"use client";

import React from "react";
import "./card2.css";
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  containerHeight?: string;
  containerWidth?: string;
}
const Card: React.FC<CardProps> = ({
  title,
  children,
  className,
  containerHeight,
  containerWidth,
}) => {
  return (
    <div
      className={`wallet-font-body glass-card-2 ${className || ""}`}
      style={{
    height: containerHeight || "400px",
    width: containerWidth || "500px",
  }}
    >
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-content-2">{children}</div>
    </div>
  );
};
export default Card;
