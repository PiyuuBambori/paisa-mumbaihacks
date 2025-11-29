"use client";

import React from "react";
import "./card.css";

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
      className={`glass-card ${className || ""}`}
      style={{
        height: containerHeight,
        width: containerWidth,
      }}
    >
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-content">{children}</div>
    </div>
  );
};
export default Card;
