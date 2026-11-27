/**
 * Feature: File upload zone
 * Purpose: Lets a teacher drag files in or browse for PDFs, DOCX files, and images, tagged with a file type.
 * Flow: choose a category -> drop files or click Browse -> handler forwards the file list and category to the parent -> parent uploads them for the selected assessment.
 * State: fileType is the selected category; dragging highlights the drop area.
 * Dependencies: React useRef/useState, upload icon, Button, Select, FILE_TYPES, IconBadge, UploadZone.css.
 */
import "./UploadZone.css";

import { useRef, useState } from "react";

import upload from "../../../../assets/icons/upload.svg";
import Button from "../../../../components/Button/Button";
import Select from "../../../../components/Select/Select";
import { FILE_TYPES } from "../../../../lib/constants";
import IconBadge from "../IconBadge/IconBadge";

export default function UploadZone({ onFiles }) {
  // Ref points at the hidden input so the styled Browse button can open it.
  const inputRef = useRef(null);
  const [fileType, setFileType] = useState("reference");
  const [dragging, setDragging] = useState(false);

  const browse = (e) => {
    const picked = [...e.target.files];
    // Reset the input so selecting the same file again still fires onChange.
    e.target.value = "";
    onFiles(picked, fileType);
  };

  const drop = (e) => {
    // Prevent the browser from opening the dropped file.
    e.preventDefault();
    setDragging(false);
    onFiles([...e.dataTransfer.files], fileType);
  };

  return (
    <div
      className={`upload-zone${dragging ? " upload-zone-active" : ""}`}
      onDragLeave={() => setDragging(false)}
      onDragOver={(e) => {
        // Required to mark the zone as a valid drop target.
        e.preventDefault();
        setDragging(true);
      }}
      onDrop={drop}
    >
      {/* Hidden native input provides the file picker and accept/multiple constraints. */}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,image/*"
        multiple
        hidden
        onChange={browse}
      />
      <IconBadge src={upload} />
      <p className="upload-zone-title">Drag and drop files here</p>
      <p className="upload-zone-hint">PDF, DOCX or images</p>
      <div className="upload-zone-controls">
        {/* Category is sent with every file selected through this zone. */}
        <Select
          aria-label="File type"
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
        >
          {Object.entries(FILE_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Button variant="secondary" onClick={() => inputRef.current.click()}>
          Browse files
        </Button>
      </div>
    </div>
  );
}
