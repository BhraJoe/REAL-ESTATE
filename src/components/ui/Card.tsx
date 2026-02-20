import React from "react";

export interface CardProps {
     children: React.ReactNode;
     className?: string;
     hover?: boolean;
     padding?: "none" | "sm" | "md" | "lg";
     onClick?: () => void;
}

export function Card({
     children,
     className = "",
     hover = true,
     padding = "md",
     onClick,
}: CardProps) {
     const paddingStyles = {
          none: "",
          sm: "p-3",
          md: "p-5",
          lg: "p-8",
     };

     return (
          <div
               className={`
        bg-[var(--surface)]
        rounded-xl
        shadow-[var(--shadow-md)]
        overflow-hidden
        ${hover ? "transition-all duration-300 hover:shadow-[var(--shadow-xl)] hover:-translate-y-1" : ""}
        ${paddingStyles[padding]}
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
               onClick={onClick}
          >
               {children}
          </div>
     );
}

export interface CardHeaderProps {
     children: React.ReactNode;
     className?: string;
}

export function CardHeader({ children, className = "" }: CardHeaderProps) {
     return (
          <div className={`mb-4 ${className}`}>
               {children}
          </div>
     );
}

export interface CardTitleProps {
     children: React.ReactNode;
     className?: string;
     as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({ children, className = "", as: Component = "h3" }: CardTitleProps) {
     return (
          <Component className={`text-xl font-semibold text-[var(--text-primary)] ${className}`}>
               {children}
          </Component>
     );
}

export interface CardDescriptionProps {
     children: React.ReactNode;
     className?: string;
}

export function CardDescription({ children, className = "" }: CardDescriptionProps) {
     return (
          <p className={`text-[var(--text-secondary)] mt-1 ${className}`}>
               {children}
          </p>
     );
}

export interface CardContentProps {
     children: React.ReactNode;
     className?: string;
}

export function CardContent({ children, className = "" }: CardContentProps) {
     return (
          <div className={className}>
               {children}
          </div>
     );
}

export interface CardFooterProps {
     children: React.ReactNode;
     className?: string;
}

export function CardFooter({ children, className = "" }: CardFooterProps) {
     return (
          <div className={`mt-4 pt-4 border-t border-[var(--border)] ${className}`}>
               {children}
          </div>
     );
}
