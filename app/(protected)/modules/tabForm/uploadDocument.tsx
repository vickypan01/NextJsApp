"use client";

import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";

import Button from "@/common_components/button";
import FileUpload from "@/common_components/fileUpload";

import type { TabFormData } from "./tabFormSchema";

interface UploadDocumentProps {
  control: Control<TabFormData>;
  errors: FieldErrors<TabFormData>;
  onNext: () => void;
}

const UploadDocument = ({ control, errors, onNext }: UploadDocumentProps) => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Upload Documents</h2>

      <hr />

      <div className="mt-4">
        <Controller
          name="uploadDocuments.panCard"
          control={control}
          render={({ field }) => (
            <FileUpload
              accept="image/*"
              label="Upload Pan Card"
              onChange={(selectedFile) => {
                field.onChange(selectedFile);
              }}
              error={
                errors.uploadDocuments?.panCard?.message as string | undefined
              }
            />
          )}
        />
      </div>

      <div className="mt-4">
        <Controller
          name="uploadDocuments.aadhaarCard"
          control={control}
          render={({ field }) => (
            <FileUpload
              accept="image/*"
              label="Upload Aadhar Card"
              onChange={(selectedFile) => {
                field.onChange(selectedFile);
              }}
              error={
                errors.uploadDocuments?.aadhaarCard?.message as
                  | string
                  | undefined
              }
            />
          )}
        />
      </div>

      <div className="mt-4 text-right">
        <Button variant="secondary" type="button" onClick={onNext}>
          Next Step
        </Button>
      </div>
    </div>
  );
};

export default UploadDocument;
