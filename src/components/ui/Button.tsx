import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
     variant?: "primary" | "secondary" | "outline" | "ghost";
     size?: "sm" | "md" | "lg";
     isLoading?: boolean;
     leftIcon?: React.ReactNode;
     rightIcon?: React.ReactNode;
}

export function Button({
     children,
     variant = "primary",
     size = "md",
     isLoading = false,
     leftIcon,
     rightIcon,
     className = "",
     disabled,
     ...props
}: ButtonProps) {
     const baseStyles = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

     const variantStyles = {
          primary: "bg-[var(--primary)] text-white hover:bg-[var(--primary-light)] focus:ring-[var(--primary)]",
          secondary: "bg-[var(--secondary)] text-[var(--text-primary)] hover:bg-[var(--secondary-light)] focus:ring-[var(--secondary)]",
          outline: "border-2 border-[var(--primary)] text-[var(--primary)] bg-transparent hover:bg-[var(--primary)] hover:text-white focus:ring-[var(--primary)]",
          ghost: "text-[var(--text-primary)] hover:bg-[var(--neutral-100)] focus:ring-[var(--neutral-400)]",
     };

     const sizeStyles = {
          sm: "px-3 py-1.5 text-sm",
          md: "px-5 py-2.5 text-base",
          lg: "px-7 py-3.5 text-lg",
     };

     return (
          <button
               className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
               disabled={disabled || isLoading}
               {...props}
          >
               {isLoading ? (
                    <svg
                         className="animate-spin -ml-1 mr-2 h-4 w-4"
                         xmlns="http://www.w3.org/2000/svg"
                         fill="none"
                         viewBox="0 0 24 24"
                    >
                         <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                         />
                         <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                         />
                    </svg>
               ) : leftIcon}
               {children}
               {!isLoading && rightIcon}
          </button>
     );
}
