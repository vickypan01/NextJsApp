import React, { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "outline"
  | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      loading = false,
      loadingText = "Loading...",
      fullWidth = false,
      disabled,
      className = "",
      type = "button",
      ...props
    },
    ref,
  ) => {
    const variants: Record<ButtonVariant, string> = {
      primary: `
        bg-blue-600 text-white
        hover:bg-blue-700
        focus:ring-blue-500
        py-2 px-4 rounded
      `,

      secondary: `
        bg-gray-600 text-white
        hover:bg-gray-700
        focus:ring-gray-500
        py-2 px-4 rounded
      `,

      success: `
        bg-green-600 text-white
        hover:bg-green-700
        focus:ring-green-500
        py-2 px-4 rounded
      `,

      danger: `
        bg-red-600 text-white
        hover:bg-red-700
        focus:ring-red-500
        py-2 px-4 rounded
      `,

      warning: `
        bg-yellow-500 text-white
        hover:bg-yellow-600
        focus:ring-yellow-400
        py-2 px-4 rounded
      `,

      info: `
        bg-cyan-600 text-white
        hover:bg-cyan-700
        focus:ring-cyan-500
        py-2 px-4 rounded
      `,

      outline: `
        border border-blue-600
        bg-transparent text-blue-600
        hover:bg-blue-50
        focus:ring-blue-500
        py-2 px-4 rounded
      `,

      ghost: `
        bg-transparent text-gray-700
        hover:bg-gray-100
        focus:ring-gray-400
        py-2 px-4 rounded
      `,
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        {...props}
        className={`
          inline-flex items-center justify-center
          gap-2 rounded-md px-4 py-2
          text-sm font-medium
          transition-all duration-200
          outline-none
          focus:ring-2 focus:ring-offset-2
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${variants[variant]}
          ${fullWidth ? "w-full" : ""}
          ${className}
        `}
      >
        {loading && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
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
              d="
                M4 12a8 8 0 018-8
                V0C5.373 0 0 5.373 0 12h4z
              "
            />
          </svg>
        )}

        {loading ? loadingText : children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
