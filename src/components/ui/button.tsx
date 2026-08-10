import React from "react";
import Link from "next/link";

interface ButtonProps {
  variant?: "primary" | "ghost" | "outline-white";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  dataCta?: string;
  roundedVariant?: "pill" | "input"; // 'pill' for 9999px, 'input' for 8px (nested variant)
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  children,
  icon,
  iconPosition = "right",
  className = "",
  type = "button",
  disabled = false,
  dataCta,
  roundedVariant = "pill",
}: ButtonProps) {
  // Base classes
  let baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue disabled:opacity-50 disabled:cursor-not-allowed";

  // Radius classes
  const radiusClass = roundedVariant === "input" ? "rounded-inputs" : "rounded-buttons";
  baseClasses = `${baseClasses} ${radiusClass}`;

  // Size classes
  let sizeClasses = "";
  if (size === "sm") {
    sizeClasses = "text-body-sm px-4 py-2 gap-1.5";
  } else if (size === "lg") {
    sizeClasses = "text-subheading px-8 py-4 gap-2.5";
  } else {
    // md: standard 14px 28px equivalent (or text-body)
    sizeClasses = "text-body px-7 py-3.5 gap-2";
  }

  // Variant classes
  let variantClasses = "";
  switch (variant) {
    case "primary":
      variantClasses = "bg-primary-blue text-white font-sora font-semibold hover:bg-primary-blue/90 hover:shadow-xl";
      break;
    case "ghost":
      variantClasses = "bg-transparent text-primary-blue font-dm-sans font-normal hover:bg-frost-surface px-2 py-1 gap-1";
      // override padding/size for ghost if not customized
      if (size === "md") {
        sizeClasses = "text-body px-3 py-1.5 gap-1.5";
      }
      break;
    case "outline-white":
      variantClasses = "bg-transparent border-1.5 border-white text-white font-dm-sans font-medium hover:bg-white hover:text-midnight-navy";
      break;
  }

  const combinedClasses = `${baseClasses} ${sizeClasses} ${variantClasses} ${className}`;

  const renderContent = () => (
    <>
      {icon && iconPosition === "left" && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    // If it's an external link or tel/mailto/wa.me, render normal anchor, else Next.js Link
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={combinedClasses}
          data-cta={dataCta}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {renderContent()}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={combinedClasses} data-cta={dataCta}>
        {renderContent()}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      data-cta={dataCta}
    >
      {renderContent()}
    </button>
  );
}
