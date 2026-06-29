import React from "react";

interface CALogoProps {
  className?: string;
  showText?: boolean;
}

export const CALogo: React.FC<CALogoProps> = ({ className = "w-16 h-16", showText = true }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`} id="ca_logo_container">
      <img
        src="/ca-logo.png"
        alt="CA India Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
