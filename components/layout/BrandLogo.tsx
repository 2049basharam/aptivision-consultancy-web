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
        src="/brand/aptivision-consultancy-stacked.svg"
        alt="Aptivision Consultancy"
        className="h-32 w-auto select-none"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/brand/aptivision-icon.svg"
        alt=""
        aria-hidden="true"
        className="h-7 w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-bold tracking-[0.14em] uppercase ${
            inverted ? "text-white" : "text-[#4A0DA6]"
          }`}
        >
          APTIVISION
        </span>
        <span
          className={`text-[9.5px] font-semibold tracking-[0.24em] uppercase mt-1 ${
            inverted ? "text-brand-accent" : "text-[#8C4DF7]"
          }`}
        >
          CONSULTANCY
        </span>
      </span>
    </span>
  );
}
