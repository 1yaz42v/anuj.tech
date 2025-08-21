"use client";

import { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

// Define variants using CVA
const button = cva(
  "border h-12 rounded-full px-6 font-medium transition-colors duration-200",
  {
    variants: {
      variant: {
        primary: "bg-[#7ADAA5] text-neutral-950 border-[#7ADAA5] hover:bg-[#6FCF9C]",
        secondary: "border-white text-white bg-transparent hover:bg-white/10",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

interface ButtonProps extends HTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <button className={cn(button({ variant }), className)} {...props} />;
}
