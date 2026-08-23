import Button from "@/common_components/button";
import InputField from "@/common_components/input";
import SelectBox from "@/common_components/select";
import React from "react";

const TaxInformation = () => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Tax Information</h2>
      <hr />
      <div className="mt-4">
        <SelectBox
          label="Tax Status"
          name="taxStatus"
          id="taxStatus"
          options={[
            { value: "individual", label: "Individual" },
            { value: "joint", label: "Joint" },
          ]}
        />
      </div>
      <div className="mt-4">
        <SelectBox
          label="Financial Year"
          name="financialYear"
          id="financialYear"
          options={[
            { value: "2022-2023", label: "2022-2023" },
            { value: "2023-2024", label: "2023-2024" },
          ]}
        />
      </div>
      <div className="mt-4">
        <InputField label="PAN Number" name="panNumber" id="panNumber" />
      </div>
      <div className="mt-4">
        <InputField
          label="Aadhar Number"
          name="aadharNumber"
          id="aadharNumber"
        />
      </div>
      <div className="mt-4">
        <InputField
          type="number"
          label="Total Income"
          name="totalIncome"
          id="totalIncome"
        />
      </div>
      <div className="mt-4 text-right">
        <Button variant="secondary">Next Step</Button>
      </div>
    </div>
  );
};

export default TaxInformation;
