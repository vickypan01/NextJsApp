import Button from "@/common_components/button";
import InputField from "@/common_components/input";
import SelectBox from "@/common_components/select";
import React from "react";

const UserDetails = () => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Personal Details</h2>
      <div className="mt-4">
        <InputField label="First Name" name="firstName" id="firstName" />
      </div>
      <div className="mt-4">
        <InputField label="Last Name" name="lastName" id="lastName" />
      </div>
      <div className="mt-4">
        <InputField label="Email" name="email" id="email" />
      </div>
      <div className="mt-4">
        <InputField label="Phone Number" name="phone" id="phone" />
      </div>
      <div className="mt-4">
        <InputField label="Address" name="address" id="address" />
      </div>
      <div className="mt-4">
        <SelectBox
          label="Gender"
          name="gender"
          id="gender"
          options={[
            { label: "Select Gender", value: "" },
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
          ]}
        />
      </div>
      <div className="mt-4 text-right">
        <Button variant="secondary">Next Step</Button>
      </div>
    </div>
  );
};

export default UserDetails;
