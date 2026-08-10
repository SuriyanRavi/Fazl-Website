import React from "react";
import Button from "./button";
import PillTag from "./pill-tag";
import { ArrowRight } from "lucide-react";

interface FeatureCardProps {
  category?: string;
  categoryVariant?: "neutral" | "emphasis" | "green-light";
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  icon?: React.ReactNode;
  bgVariant?: "white" | "frost";
  className?: string;
  dataCta?: string;
  onClick?: () => void;
}

export default function FeatureCard({
  category,
  categoryVariant = "neutral",
  title,
  description,
  linkText = "Get this sorted",
  linkHref,
  icon,
  bgVariant = "frost",
  className = "",
  dataCta,
  onClick,
}: FeatureCardProps) {
  const bgClass = bgVariant === "white" ? "bg-white" : "bg-frost-surface";
  
  return (
    <div
      className={`relative flex flex-col justify-between rounded-cards ${bgClass} p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group ${className}`}
    >
      {/* Floating Overlapping Icon Badge */}
      {icon && (
        <div className="absolute -top-3.5 -right-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-green text-white shadow-md transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      )}

      <div className="flex flex-col items-start gap-4">
        {/* Category Badge */}
        {category && (
          <PillTag variant={categoryVariant} className="mb-2">
            {category}
          </PillTag>
        )}

        {/* Title */}
        <h3 className="font-sora font-semibold text-heading text-midnight-navy leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="font-dm-sans font-normal text-body text-steel-blue-gray leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {/* CTA Text Link */}
      {linkHref && (
        <div className="mt-auto">
          <Button
            variant="ghost"
            href={linkHref}
            dataCta={dataCta}
            onClick={onClick}
            className="group/btn p-0 text-primary-blue hover:text-primary-blue/80 hover:bg-transparent"
            icon={<ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />}
            iconPosition="right"
          >
            {linkText}
          </Button>
        </div>
      )}
    </div>
  );
}
