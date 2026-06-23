import React, { useEffect, useMemo, useRef, useState } from "react";

export interface AutoSuggestOption {
  label: string;
  value: string | number;
}

interface AutoSuggestProps {
  name: string;
  label?: string;
  placeholder?: string;
  options: AutoSuggestOption[];
  value?: string | number;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
  debounceTime?: number;
  onBlur?: () => void;
  onSearch?: (searchText: string) => void;
  onChange: (
    event: {
      target: {
        name: string;
        value: string | number | undefined;
      };
    },
    selectedOption?: AutoSuggestOption | null,
  ) => void;
}

const SearchIcon = () => (
  <svg
    className="h-5 w-5 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="h-5 w-5 text-gray-400 hover:text-red-500"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 6l12 12M18 6L6 18"
    />
  </svg>
);

const AutoSuggest: React.FC<AutoSuggestProps> = ({
  name,
  label,
  placeholder = "Search...",
  options,
  value,
  required = false,
  disabled = false,
  error,
  className = "",
  debounceTime = 350,
  onBlur,
  onSearch,
  onChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const [searchText, setSearchText] = useState("");

  const [debouncedSearchText, setDebouncedSearchText] = useState("");

  const [internalError, setInternalError] = useState("");

  const selectedOption = useMemo(() => {
    return options.find((option) => option.value === value) || null;
  }, [options, value]);

  // Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);

      onSearch?.(searchText);
    }, debounceTime);

    return () => clearTimeout(timer);
  }, [searchText, debounceTime, onSearch]);

  // Outside Click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);

        if (required && !selectedOption) {
          setInternalError("Please select a value");
        }

        onBlur?.();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [required, selectedOption, onBlur]);

  const filteredOptions = useMemo(() => {
    if (!debouncedSearchText.trim()) {
      return options;
    }

    return options.filter((option) =>
      option.label.toLowerCase().includes(debouncedSearchText.toLowerCase()),
    );
  }, [options, debouncedSearchText]);

  const displayValue =
    selectedOption && searchText === "" ? selectedOption.label : searchText;

  const handleSelect = (option: AutoSuggestOption) => {
    setSearchText("");
    setInternalError("");
    setIsOpen(false);

    onChange(
      {
        target: {
          name,
          value: option.value,
        },
      },
      option,
    );
  };

  const handleClear = () => {
    setSearchText("");

    if (required) {
      setInternalError("Please select a value");
    }

    onChange(
      {
        target: {
          name,
          value: undefined,
        },
      },
      null,
    );
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {label && (
        <label className="mb-2 block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          type="text"
          disabled={disabled}
          value={displayValue}
          placeholder={placeholder}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setSearchText(e.target.value);

            setInternalError("");

            setIsOpen(true);

            if (selectedOption) {
              onChange(
                {
                  target: {
                    name,
                    value: undefined,
                  },
                },
                null,
              );
            }
          }}
          className={`
            w-full rounded-md border
            px-3 py-2 pr-10
            outline-none
            transition
            focus:ring-2 focus:ring-blue-500
            disabled:bg-gray-100
            ${error || internalError ? "border-red-500" : "border-gray-300"}
          `}
        />

        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => {
            if (selectedOption) {
              handleClear();
            }
          }}
        >
          {selectedOption ? <CloseIcon /> : <SearchIcon />}
        </button>
      </div>

      {(error || internalError) && (
        <p className="mt-1 text-sm text-red-500">{error || internalError}</p>
      )}

      {isOpen && filteredOptions.length > 0 && (
        <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white shadow-lg">
          {filteredOptions.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className="cursor-pointer px-4 py-2 hover:bg-gray-100"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {isOpen && filteredOptions.length === 0 && debouncedSearchText && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm text-gray-500 shadow-lg">
          No results found
        </div>
      )}
    </div>
  );
};

export default AutoSuggest;
