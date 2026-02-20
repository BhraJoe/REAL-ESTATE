import React from "react";

export interface BadgeProps {
     children: React.ReactNode;
     variant?: "primary" | "secondary" | "success" | "warning" | "error" | "featured";
     size?: "sm" | "md";
     className?: string;
     onClick?: () => void;
}

export function Badge({
     children,
     variant = "primary",
     size = "md",
     className = "",
     onClick,
}: BadgeProps) {
     const variantStyles = {
          primary: "bg-[var(--primary)] text-white",
          secondary: "bg-[var(--secondary)] text-[var(--text-primary)]",
          success: "bg-[#dcfce7] text-[#166534]",
          warning: "bg-[#fef3c7] text-[#92400e]",
          error: "bg-[#fee2e2] text-[#991b1b]",
          featured: "bg-gradient-to-r from-[var(--secondary)] to-[var(--secondary-dark)] text-[var(--text-primary)]",
     };

     const sizeStyles = {
          sm: "px-2 py-0.5 text-xs",
          md: "px-3 py-1 text-sm",
     };

     return (
          <span
               className={`
        inline-flex items-center font-semibold rounded-full
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
               onClick={onClick}
          >
               {children}
          </span>
     );
}
