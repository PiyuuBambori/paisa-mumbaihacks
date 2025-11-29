"use client";

import React from "react";
import "./card-orange.css";

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return (
    <div className={`glass-card-orange ${className || ""}`}>
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-orange-content">{children}</div>
    </div>
  );
};

export default Card;
