"use client";

import React from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import Button from "@/common_components/button";
import InputField from "@/common_components/input";

import type { TabFormData } from "./tabFormSchema";

interface TaxInformationProps {
  register: UseFormRegister<TabFormData>;
  errors: FieldErrors<TabFormData>;
  onNext: () => void;
}

const TaxInformation = ({ register, errors, onNext }: TaxInformationProps) => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Financial Information</h2>

      <hr />

      {/* PAN Number */}
      <div className="mt-4">
        <InputField
          label="PAN Number"
          id="panNumber"
          {...register("financialInformation.panNumber")}
        />

        {errors.financialInformation?.panNumber && (
          <p className="mt-1 text-sm text-red-500">
            {errors.financialInformation.panNumber.message as string}
          </p>
        )}
      </div>

      {/* Bank Name */}
      <div className="mt-4">
        <InputField
          label="Bank Name"
          id="bankName"
          {...register("financialInformation.bankName")}
        />

        {errors.financialInformation?.bankName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.financialInformation.bankName.message as string}
          </p>
        )}
      </div>

      {/* Account Number */}
      <div className="mt-4">
        <InputField
          label="Account Number"
          id="accountNumber"
          type="text"
          {...register("financialInformation.accountNumber")}
        />

        {errors.financialInformation?.accountNumber && (
          <p className="mt-1 text-sm text-red-500">
            {errors.financialInformation.accountNumber.message as string}
          </p>
        )}
      </div>

      {/* IFSC Code */}
      <div className="mt-4">
        <InputField
          label="IFSC Code"
          id="ifscCode"
          {...register("financialInformation.ifscCode")}
        />

        {errors.financialInformation?.ifscCode && (
          <p className="mt-1 text-sm text-red-500">
            {errors.financialInformation.ifscCode.message as string}
          </p>
        )}
      </div>

      {/* Annual Income */}
      <div className="mt-4">
        <InputField
          type="number"
          label="Annual Income"
          id="annualIncome"
          {...register("financialInformation.annualIncome")}
        />

        {errors.financialInformation?.annualIncome && (
          <p className="mt-1 text-sm text-red-500">
            {errors.financialInformation.annualIncome.message as string}
          </p>
        )}
      </div>

      {/* Next Button */}
      <div className="mt-4 text-right">
        <Button variant="secondary" type="button" onClick={onNext}>
          Next Step
        </Button>
      </div>
    </div>
  );
};

export default TaxInformation;
