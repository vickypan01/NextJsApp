import React, { forwardRef, SelectHTMLAttributes } from "react";

interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

interface SelectBoxProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  required?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

const SelectBox = forwardRef<HTMLSelectElement, SelectBoxProps>(
  (
    {
      label,
      error,
      required,
      options,
      placeholder = "Select an option",
      className = "",
      id,
      name,
      ...props
    },
    ref,
  ) => {
    const selectId = id || name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        <select
          ref={ref}
          id={id}
          name={name}
          {...props}
          className={`
            w-full rounded-md border bg-white px-3 py-2 text-sm
            outline-none transition-all duration-200
            disabled:cursor-not-allowed disabled:bg-gray-100
            focus:ring-2 focus:ring-blue-500
            ${error ? "border-red-500 focus:ring-red-500" : "border-gray-300"}
            ${className}
          `}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    );
  },
);

SelectBox.displayName = "SelectBox";

export default SelectBox;
