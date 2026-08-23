import Button from "@/common_components/button";
import FileUpload from "@/common_components/fileUpload";
import React, { useState } from "react";

const UploadDocument = () => {
  const [panfile, setPanFile] = useState<File | null>(null);
  const [aadharfile, setAadharFile] = useState<File | null>(null);
  return (
    <div className="bg-white p-6 shadow-md rounded-md">
      <h2>Upload Documents</h2>
      <hr />
      {/* <p>This is the Upload Documents tab content.</p> */}
      <div className="mt-4">
        <FileUpload
          accept="image/*"
          label="Upload Pan Card"
          onChange={(selectedFile) => {
            setPanFile(selectedFile);
            console.log(selectedFile);
          }}
        />
      </div>
      <div className="mt-4">
        <FileUpload
          accept="image/*"
          label="Upload Aadhar Card"
          onChange={(selectedFile) => {
            setAadharFile(selectedFile);
            console.log(selectedFile);
          }}
        />
      </div>
      <div className="mt-4 text-right">
        <Button variant="secondary">Next Step</Button>
      </div>
    </div>
  );
};

export default UploadDocument;
