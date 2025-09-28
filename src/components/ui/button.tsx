"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;           // optional icon
  iconOnly?: boolean;         // icon-only mode
  iconPosition?: "left" | "right"; // position of icon relative to text
};

export function Button({
  className,
  variant = "default",
  size = "md",
  icon,
  iconOnly = false,
  iconPosition = "left",
  children,
  ...props
}: ButtonProps) {
  // Adjust padding for icon-only
  const sizeClasses = {
    sm: iconOnly ? "p-2" : "px-2.5 py-1.5 text-xs",
    md: iconOnly ? "p-3" : "px-4 py-2 text-sm",
    lg: iconOnly ? "p-4" : "px-6 py-3 text-base",
  };

  const content = iconOnly ? (
    icon
  ) : icon ? (
    iconPosition === "left" ? (
      <>
        <span className="flex-shrink-0">{icon}</span>
        {children}
      </>
    ) : (
      <>
        {children}
        <span className="flex-shrink-0">{icon}</span>
      </>
    )
  ) : (
    children
  );

  return (
    <button
      className={cn(
        "rounded-md font-medium inline-flex items-center justify-center transition-colors",
        // variants
        variant === "default" && "bg-blue-600 text-white hover:bg-blue-700",
        variant === "outline" &&
          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
        variant === "ghost" && "text-gray-600 hover:bg-gray-100",
        // size
        sizeClasses[size],
        // spacing between icon and text
        !iconOnly && icon ? "gap-2" : "",
        className
      )}
      {...props}
    >
      {content}
    </button>
  );
}
