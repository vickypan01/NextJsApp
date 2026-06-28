"use client";

import React, { ChangeEvent, DragEvent, useRef, useState } from "react";

interface FileUploadProps {
  label?: string;
  accept?: string;
  maxSizeMB?: number;
  error?: string;
  disabled?: boolean;
  onChange: (file: File | null) => void;
}

const UploadIcon = () => (
  <svg
    className="h-12 w-12 text-gray-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
    />
  </svg>
);

const FileUpload: React.FC<FileUploadProps> = ({
  label = "Upload File",
  accept = "*",
  maxSizeMB = 5,
  error,
  disabled = false,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [dragActive, setDragActive] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [internalError, setInternalError] = useState("");

  const validateFile = (file: File) => {
    const maxBytes = maxSizeMB * 1024 * 1024;

    if (file.size > maxBytes) {
      const message = `File size must be less than ${maxSizeMB} MB`;

      setInternalError(message);
      onChange(null);

      return false;
    }

    setInternalError("");
    return true;
  };

  const handleFile = (file: File) => {
    if (!validateFile(file)) {
      return;
    }

    setSelectedFile(file);
    onChange(file);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setDragActive(false);

    const file = e.dataTransfer.files?.[0];

    if (file) {
      handleFile(file);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      <div
        className={`
          flex min-h-[220px] cursor-pointer flex-col items-center justify-center
          rounded-lg border-2 border-dashed p-6 text-center
          transition-all
          ${dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
          ${disabled ? "cursor-not-allowed bg-gray-100" : ""}
        `}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragActive(false);
        }}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
      >
        <UploadIcon />

        <h3 className="mt-4 text-lg font-semibold">Select File Here</h3>

        <p className="mt-2 text-sm text-gray-500">Supported Files: {accept}</p>

        <button
          type="button"
          className="mt-6 rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Choose File
        </button>

        {selectedFile && (
          <div className="mt-4 rounded bg-green-50 px-4 py-2 text-sm text-green-700">
            {selectedFile.name}
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          disabled={disabled}
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      {(error || internalError) && (
        <p className="mt-2 text-sm text-red-500">{error || internalError}</p>
      )}
    </div>
  );
};

export default FileUpload;
