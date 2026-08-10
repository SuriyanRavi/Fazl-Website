import React from "react";

interface EyebrowLabelProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export default function EyebrowLabel({
  children,
  className = "",
  light = false,
}: EyebrowLabelProps) {
  const colorClass = light ? "text-frost-surface/80" : "text-steel-blue-gray";
  return (
    <span
      className={`font-dm-sans font-medium text-caption uppercase tracking-[0.125em] ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
}
