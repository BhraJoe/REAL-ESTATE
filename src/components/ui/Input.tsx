import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
     label?: string;
     error?: string;
     hint?: string;
     leftIcon?: React.ReactNode;
     rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
     ({ label, error, hint, leftIcon, rightIcon, className = "", id, ...props }, ref) => {
          const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

          return (
               <div className="w-full">
                    {label && (
                         <label
                              htmlFor={inputId}
                              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                         >
                              {label}
                         </label>
                    )}
                    <div className="relative">
                         {leftIcon && (
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                                   {leftIcon}
                              </div>
                         )}
                         <input
                              ref={ref}
                              id={inputId}
                              className={`
              w-full px-4 py-2.5 text-base
              border rounded-lg
              bg-[var(--surface)]
              text-[var(--text-primary)]
              placeholder:text-[var(--text-muted)]
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20
              disabled:opacity-50 disabled:cursor-not-allowed
              ${leftIcon ? "pl-10" : ""}
              ${rightIcon ? "pr-10" : ""}
              ${error
                                        ? "border-[var(--error)] focus:border-[var(--error)] focus:ring-[var(--error)]/20"
                                        : "border-[var(--border)] focus:border-[var(--primary)]"
                                   }
              ${className}
            `}
                              {...props}
                         />
                         {rightIcon && (
                              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                                   {rightIcon}
                              </div>
                         )}
                    </div>
                    {error && (
                         <p className="mt-1.5 text-sm text-[var(--error)]">{error}</p>
                    )}
                    {hint && !error && (
                         <p className="mt-1.5 text-sm text-[var(--text-muted)]">{hint}</p>
                    )}
               </div>
          );
     }
);

Input.displayName = "Input";

// Select Component
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
     label?: string;
     error?: string;
     options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
     ({ label, error, options, className = "", id, ...props }, ref) => {
          const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

          return (
               <div className="w-full">
                    {label && (
                         <label
                              htmlFor={selectId}
                              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                         >
                              {label}
                         </label>
                    )}
                    <select
                         ref={ref}
                         id={selectId}
                         className={`
            w-full px-4 py-2.5 text-base
            border rounded-lg
            bg-[var(--surface)]
            text-[var(--text-primary)]
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error
                                   ? "border-[var(--error)] focus:border-[var(--error)]"
                                   : "border-[var(--border)] focus:border-[var(--primary)]"
                              }
            ${className}
          `}
                         {...props}
                    >
                         {options.map((option) => (
                              <option key={option.value} value={option.value}>
                                   {option.label}
                              </option>
                         ))}
                    </select>
                    {error && (
                         <p className="mt-1.5 text-sm text-[var(--error)]">{error}</p>
                    )}
               </div>
          );
     }
);

Select.displayName = "Select";

// Textarea Component
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
     label?: string;
     error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
     ({ label, error, className = "", id, ...props }, ref) => {
          const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");

          return (
               <div className="w-full">
                    {label && (
                         <label
                              htmlFor={textareaId}
                              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                         >
                              {label}
                         </label>
                    )}
                    <textarea
                         ref={ref}
                         id={textareaId}
                         className={`
            w-full px-4 py-2.5 text-base
            border rounded-lg
            bg-[var(--surface)]
            text-[var(--text-primary)]
            placeholder:text-[var(--text-muted)]
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20
            disabled:opacity-50 disabled:cursor-not-allowed
            resize-none
            ${error
                                   ? "border-[var(--error)] focus:border-[var(--error)]"
                                   : "border-[var(--border)] focus:border-[var(--primary)]"
                              }
            ${className}
          `}
                         {...props}
                    />
                    {error && (
                         <p className="mt-1.5 text-sm text-[var(--error)]">{error}</p>
                    )}
               </div>
          );
     }
);

Textarea.displayName = "Textarea";
