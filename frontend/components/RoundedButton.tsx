import React from "react";
import "./RoundedButton.css";

interface RoundedButtonProps {
  icon: React.ReactNode;     // lucide icon or any React node
  alt?: string;             
  onClick?: () => void;     
}

const RoundedButton: React.FC<RoundedButtonProps> = ({ icon, onClick }) => {
  return (
    <button className="rounded-btn" onClick={onClick}>
      {icon}
    </button>
  );
};

export default RoundedButton;
