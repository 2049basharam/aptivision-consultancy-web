import React from "react";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked";
  inverted?: boolean;
}

export function BrandLogo({
  variant = "horizontal",
  inverted = false,
}: BrandLogoProps) {
  if (variant === "stacked") {
    return (
      <img
        src="/brand/aptivision-consultancy-logo.svg"
        alt="Aptivision Consultancy"
        className="h-24 w-auto select-none"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/brand/aptivision-icon.svg"
        alt=""
        aria-hidden="true"
        className="h-8 w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-bold tracking-[0.14em] uppercase ${
            inverted ? "text-white" : "text-ink"
          }`}
        >
          APTIVISION
        </span>
        <span
          className={`text-[9.5px] font-semibold tracking-[0.24em] uppercase mt-1 ${
            inverted ? "text-brand-accent" : "text-brand"
          }`}
        >
          CONSULTANCY
        </span>
      </span>
    </span>
  );
}
