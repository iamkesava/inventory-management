import React, { useState } from "react";
import FileList from "../components/FileList";
import FileUpload from "../components/FileUpload";

export default function ExcelUploader() {
  const [refresh, setRefresh] = useState(false);

  // Function to toggle refresh state
  const triggerRefresh = () => setRefresh((prev) => !prev);

  return (
    <div style={{minHeight: "100vh",width: "100vw",}}>
      <h1>File Upload & Download</h1>
      <FileUpload onUploadSuccess={triggerRefresh} />
      <FileList refresh={refresh} />
    </div>
  );
}



