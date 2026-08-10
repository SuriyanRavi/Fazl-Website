import React from "react";

interface PillTagProps {
  children: React.ReactNode;
  variant?: "neutral" | "emphasis" | "green-light";
  className?: string;
}

export default function PillTag({
  children,
  variant = "neutral",
  className = "",
}: PillTagProps) {
  let variantClasses = "";
  
  switch (variant) {
    case "emphasis":
      // Secondary Green bg + white text
      variantClasses = "bg-secondary-green text-white font-semibold";
      break;
    case "green-light":
      // Light green outline/tint for live status
      variantClasses = "bg-secondary-green/10 text-secondary-green border border-secondary-green/20 font-medium";
      break;
    case "neutral":
    default:
      // Mist Blue bg + navy text
      variantClasses = "bg-frost-surface text-slate-navy border border-mist-blue/30 font-medium";
      break;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-caption font-dm-sans transition-all duration-200 ${variantClasses} ${className}`}
    >
      {children}
    </span>
  );
}
