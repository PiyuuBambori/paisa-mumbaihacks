"use client";

import React from "react";
import "./Table.css";

interface TableProps {
  headers: string[];
  rows: (string | number)[][];
  className?: string;
}

const Table: React.FC<TableProps> = ({ headers, rows, className }) => {
  return (
    <div className={`table-container ${className || ""}`}>
      <table className="simple-table">
        <thead className="sticky top-0 z-10">
          <tr>
            {headers.map((header, i) => (
              <th key={i}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
