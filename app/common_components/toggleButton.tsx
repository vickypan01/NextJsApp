import React, { forwardRef, InputHTMLAttributes } from "react";

interface ToggleButtonProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label?: string;
  error?: string;
  required?: boolean;
}

const ToggleButton = forwardRef<HTMLInputElement, ToggleButtonProps>(
  (
    { label, error, required, className = "", id, name, disabled, ...props },
    ref,
  ) => {
    const toggleId = id || name;

    return (
      <div className="w-full">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={toggleId}
              className="text-sm font-medium text-gray-700"
            >
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>
          )}

          <label
            htmlFor={toggleId}
            className={`
              relative inline-flex cursor-pointer items-center
              ${disabled ? "cursor-not-allowed opacity-50" : ""}
              ${className}
            `}
          >
            <input
              ref={ref}
              id={id}
              name={name}
              type="checkbox"
              disabled={disabled}
              className="peer sr-only"
              {...props}
            />

            <div
              className="
                h-6 w-11 rounded-full
                bg-gray-300
                transition-colors duration-200
                peer-checked:bg-blue-600
                peer-focus:outline-none
                peer-focus:ring-2
                peer-focus:ring-blue-500
                peer-focus:ring-offset-2
                after:absolute
                after:left-[2px]
                after:top-[2px]
                after:h-5
                after:w-5
                after:rounded-full
                after:border
                after:border-gray-300
                after:bg-white
                after:transition-all
                after:content-['']
                peer-checked:after:translate-x-full
                peer-checked:after:border-white
              "
            />
          </label>
        </div>

        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

ToggleButton.displayName = "ToggleButton";

export default ToggleButton;
