import React from "react";

const Button = ({ children, className = "", onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center transition-all duration-300 active:scale-95 disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
