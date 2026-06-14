import React from "react";

interface BrandLogoProps {
  className?: string;
  variant?: "full" | "icon" | "inline";
  textColor?: "dark" | "light" | "white";
  size?: "sm" | "md" | "lg" | "xl";
}

export function BrandLogo({ 
  className = "", 
  variant = "full", 
  textColor = "dark", 
  size = "md" 
}: BrandLogoProps) {
  
  // Custom sizes for the SVG icon
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-24 h-24"
  };

  const textColors = {
    dark: "text-slate-900",
    light: "text-slate-200",
    white: "text-white"
  };

  const subtitleColors = {
    dark: "text-slate-600",
    light: "text-teal-400",
    white: "text-slate-300"
  };

  const logoIcon = (
    <svg 
      viewBox="0 0 100 100" 
      className={`${iconSizes[size]} shrink-0 select-none`}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background/Base Connections - Stars forming people */}
      {/* 1. Orange/Yellow Figure (Left/Lower-Left) */}
      <path 
        d="M 50 50 L 15 42 C 18 30, 28 20, 42 15 Z" 
        fill="#FF9800" 
      />
      <circle cx="28" cy="36" r="6" fill="#FF9800" />

      {/* 2. Red-Orange Figure (Top) */}
      <path 
        d="M 50 50 L 50 15 C 38 18, 28 28, 15 42 Z" 
        fill="#FF5722" 
      />
      <circle cx="36" cy="28" r="6" fill="#FF5722" />

      {/* 3. Blue Figure (Upper-Right) */}
      <path 
        d="M 50 50 L 85 42 C 82 30, 72 20, 50 15 Z" 
        fill="#2196F3" 
      />
      <circle cx="68" cy="32" r="6" fill="#2196F3" />

      {/* 4. Purple Figure (Lower-Right) */}
      <path 
        d="M 50 50 L 71 82 C 82 72, 85 58, 85 42 Z" 
        fill="#9C27B0" 
      />
      <circle cx="72" cy="62" r="6" fill="#9C27B0" />

      {/* 5. Green Figure (Bottom-Center) */}
      <path 
        d="M 50 50 L 29 82 C 40 85, 60 85, 71 82 Z" 
        fill="#4CAF50" 
      />
      <circle cx="50" cy="74" r="6" fill="#4CAF50" />

      {/* Extra Yellow highlight sector on left */}
      <path 
        d="M 50 50 L 15 42 C 15 58, 18 72, 29 82 Z" 
        fill="#FFC107" 
      />
      <circle cx="24" cy="60" r="6" fill="#FFC107" />

      {/* Spiky gear/wheel in the center (black background circle with spiky teeth for the shield outline) */}
      <path 
        d="M 50 30 
           L 54 36 L 61 33 L 61 40 L 68 40 L 65 47 L 70 51 L 63 54 L 65 61 L 58 59 L 56 65 L 50 61 L 44 65 L 42 59 L 35 61 L 37 54 L 30 51 L 35 47 L 32 40 L 39 40 L 39 33 L 46 36 Z" 
        fill="#111827" 
      />
      
      {/* Circle inner shield with text */}
      <circle cx="50" cy="50" r="14" fill="#000000" />
      <text 
        x="50" 
        y="54" 
        fill="#FFFFFF" 
        fontSize="10" 
        fontWeight="900" 
        fontFamily="sans-serif" 
        textAnchor="middle"
        letterSpacing="0.5"
      >
        IAF
      </text>
    </svg>
  );

  const wordmark = (
    <div className="flex flex-col text-left">
      <div className="flex items-center gap-0.5">
        <span className={`font-display font-extrabold text-lg sm:text-xl tracking-tight leading-none uppercase ${textColors[textColor]}`}>
          InAmigos
        </span>
        <span className={`text-[9px] font-bold align-super ${textColor === "dark" ? "text-slate-500" : "text-slate-400"}`}>
          ®
        </span>
      </div>
      <span className={`text-[10px] sm:text-[11px] font-medium tracking-wide leading-normal uppercase ${subtitleColors[textColor]}`}>
        Uniting Minds For Change
      </span>
    </div>
  );

  if (variant === "icon") {
    return logoIcon;
  }

  if (variant === "inline") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {logoIcon}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {logoIcon}
      {wordmark}
    </div>
  );
}
