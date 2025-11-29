"use client";
import "./maindiv.css";
export default function MainDiv({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="main-div">
        {children}
      </div>
    </>
  );
}
