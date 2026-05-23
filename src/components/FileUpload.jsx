import React, { useState } from "react";
import "../styles/FileUpload.css";
import FileCard from "./FileCard";

const FileUpload = () => {
  const [files, setFiles] = useState([]);

  const handleFiles = (e) => {
    const uploadedFiles = Array.from(e.target.files);

    const updatedFiles = uploadedFiles.map((file) => ({
      name: file.name,
      size: (file.size / 1024).toFixed(2),
      type: file.type,
      preview: file.type.startsWith("image")
        ? URL.createObjectURL(file)
        : null,
    }));

    setFiles([...files, ...updatedFiles]);
  };

  const removeFile = (index) => {
    const filteredFiles = files.filter((_, i) => i !== index);
    setFiles(filteredFiles);
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        <h1>Upload Your Files</h1>

        <p>Upload images, pdfs, documents and more</p>

        <label htmlFor="fileInput" className="upload-btn">
          Choose Files
        </label>

        <input
          type="file"
          id="fileInput"
          multiple
          hidden
          onChange={handleFiles}
        />
      </div>

      <div className="files-grid">
        {files.map((file, index) => (
          <FileCard
            key={index}
            file={file}
            index={index}
            removeFile={removeFile}
          />
        ))}
      </div>
    </div>
  );
};

export default FileUpload;