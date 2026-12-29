"use client";

import Button from "@/common_components/button";
import InputField from "@/common_components/input";
import SelectBox from "@/common_components/select";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { TabFormData } from "./tabFormSchema";

interface UserDetailsProps {
  register: UseFormRegister<TabFormData>;
  errors: FieldErrors<TabFormData>;
  onNext: () => void;
}

const UserDetails = ({ register, errors, onNext }: UserDetailsProps) => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Personal Details</h2>

      <div className="mt-4">
        <InputField
          label="First Name"
          // name="personalDetails.firstName"
          id="firstName"
          {...register("personalDetails.firstName")}
        />

        {errors.personalDetails?.firstName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.firstName.message}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div className="mt-4">
        <InputField
          label="Last Name"
          // name="personalDetails.lastName"
          id="lastName"
          {...register("personalDetails.lastName")}
        />

        {errors.personalDetails?.lastName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.lastName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mt-4">
        <InputField
          label="Email"
          // name="personalDetails.email"
          id="email"
          {...register("personalDetails.email")}
        />

        {errors.personalDetails?.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.email.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="mt-4">
        <InputField
          label="Phone Number"
          // name="personalDetails.phone"
          id="phone"
          {...register("personalDetails.phone")}
        />

        {errors.personalDetails?.phone && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.phone.message}
          </p>
        )}
      </div>

      {/* Address */}
      <div className="mt-4">
        <InputField
          label="Address"
          // name="personalDetails.address"
          id="address"
          {...register("personalDetails.address")}
        />

        {errors.personalDetails?.address && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.address.message}
          </p>
        )}
      </div>

      {/* Gender */}
      <div className="mt-4">
        <SelectBox
          label="Gender"
          id="gender"
          options={[
            { label: "Select Gender", value: "" },
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
          ]}
          {...register("personalDetails.gender")}
        />

        {errors.personalDetails?.gender && (
          <p className="mt-1 text-sm text-red-500">
            {errors.personalDetails.gender.message}
          </p>
        )}
      </div>

      <div className="mt-4 text-right">
        <Button variant="secondary" type="button" onClick={onNext}>
          Next Step
        </Button>
      </div>
    </div>
  );
};

export default UserDetails;
