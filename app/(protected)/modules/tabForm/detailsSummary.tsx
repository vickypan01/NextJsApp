import Button from "@/common_components/button";
import ToggleButton from "@/common_components/toggleButton";
import React from "react";

const DetailedSummary = () => {
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Details Summary</h2>
      <hr />
      <div className="mt-4 text-left">
        <ToggleButton
          label="I Have consent to the Terms and Conditions"
          name="termsAndConditions"
          id="termsAndConditions"
        />
      </div>

      <div className="mt-4 text-right">
        <Button variant="success">Final Submit</Button>
      </div>
    </div>
  );
};

export default DetailedSummary;
