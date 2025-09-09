import React, { useState } from "react";
import axios from "axios";

const FileUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://127.0.0.1:8000/api/files/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("File uploaded successfully!");
      setFile(null);

      if (onUploadSuccess) onUploadSuccess(); // 👈 refresh file list
    } catch (err) {
      console.error("Upload error:", err.response?.data || err.message);

      // 🔹 Bonus: Show backend error message if available
      alert(err.response?.data?.file?.[0] || "File upload failed!");
    }
  };

  return (
    <div>
      <h2>Upload File</h2>
      {/* restrict file types on frontend */}
      <input type="file" accept=".xls,.xlsx,.csv" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
};

export default FileUpload;


