"use client";

import React from "react";

import Button from "@/common_components/button";
import ToggleButton from "@/common_components/toggleButton";

import type { FieldErrors, UseFormSetValue } from "react-hook-form";

import type { TabFormData } from "./tabFormSchema";

interface DetailedSummaryProps {
  data: TabFormData;
  errors: FieldErrors<TabFormData>;
  onSubmit: () => void;
  setValue: UseFormSetValue<TabFormData>;
}

const DetailedSummary = ({
  data,
  errors,
  onSubmit,
  setValue,
}: DetailedSummaryProps) => {
  const termsAndConditions = data.termsAndConditions;

  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2 className="text-xl font-semibold">Details Summary</h2>

      <hr className="my-4" />

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Upload Documents
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">PAN Card</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.uploadDocuments?.panCard?.name || "Not uploaded"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Aadhaar Card</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.uploadDocuments?.aadhaarCard?.name || "Not uploaded"}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Personal Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">First Name</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.personalDetails?.firstName || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Last Name</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.personalDetails?.lastName || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Email</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.personalDetails?.email || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Phone Number</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.personalDetails?.phone || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Address</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.personalDetails?.address || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Gender</p>

            <p className="mt-1 font-medium text-gray-800 capitalize">
              {data.personalDetails?.gender || "-"}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Financial Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* PAN */}

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">PAN Number</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.financialInformation?.panNumber || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Bank Name</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.financialInformation?.bankName || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Account Number</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.financialInformation?.accountNumber || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">IFSC Code</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.financialInformation?.ifscCode || "-"}
            </p>
          </div>

          <div className="rounded-md border p-4">
            <p className="text-sm text-gray-500">Annual Income</p>

            <p className="mt-1 font-medium text-gray-800">
              {data.financialInformation?.annualIncome || "-"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t pt-6">
        <ToggleButton
          label="I Have consent to the Terms and Conditions"
          name="termsAndConditions"
          id="termsAndConditions"
          checked={termsAndConditions}
          onChange={(event) => {
            setValue("termsAndConditions", event.target.checked, {
              shouldValidate: true,
              shouldDirty: true,
              shouldTouch: true,
            });
          }}
        />

        {errors.termsAndConditions && (
          <p className="mt-2 text-sm text-red-500">
            {errors.termsAndConditions.message as string}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <Button variant="success" type="submit" onClick={onSubmit}>
          Final Submit
        </Button>
      </div>
    </div>
  );
};

export default DetailedSummary;
