import React from "react";
import "../styles/FileCard.css";

const FileCard = ({ file, index, removeFile }) => {
  return (
    <div className="file-card">
      {file.preview ? (
        <img
          src={file.preview}
          alt="preview"
          className="preview-image"
        />
      ) : (
        <div className="file-icon">📄</div>
      )}

      <div className="file-details">
        <h3>{file.name}</h3>

        <p>{file.size} KB</p>

        <span>{file.type}</span>
      </div>

      <button
        className="remove-btn"
        onClick={() => removeFile(index)}
      >
        Remove
      </button>
    </div>
  );
};

export default FileCard;