"use client";

import { useState } from "react";
import FileUpload from "../../common_components/fileUpload";

export default function UploadSection() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <FileUpload
      accept="image/*"
      onChange={(selectedFile) => {
        setFile(selectedFile);
        console.log(selectedFile);
      }}
    />
  );
}
