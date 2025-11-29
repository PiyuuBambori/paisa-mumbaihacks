"use client";

import React from "react";
import "./section1.css";

interface Section1Props {
  children: React.ReactNode;
  className?: string;
}

const Section1: React.FC<Section1Props> = ({ children, className }) => {
  return (
    <div className={`section1 ${className || ""}`}>
      {children}
    </div>
  );
};

export default Section1;
