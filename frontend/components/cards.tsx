"use client";

import React from "react";
import "./cards.css";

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
      className={`glass-cards ${className || ""}`}
      style={{
    height: containerHeight || "400px",
    width: containerWidth || "500px",
  }}
    >
      {title && <h2 className="card-title">{title}</h2>}
      <div className="cards-content">{children}</div>
    </div>
  );
};
export default Card;
