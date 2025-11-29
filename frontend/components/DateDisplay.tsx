"use client";
import React from "react";

interface DateDisplayProps {
  day: number;
  weekday: string;
  month: string;
}

const DateDisplay: React.FC<DateDisplayProps> = ({ day, weekday, month }) => {
  return (
      <div className="flex items-center gap-3 text-white p-2 ml-10">
        <div className="flex items-center justify-center p-3 w-38px h-38px rounded-full border-2 border-white text-2xl font-bold">
          {day}
        </div>
        <div className="flex flex-col">
          <span className="text-white font-semibold">{weekday},</span>
          <span className="text-white">{month}</span>
        </div>
      </div>
  );
};

export default DateDisplay;