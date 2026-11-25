import "./UploadZone.css";

import { useRef, useState } from "react";

import upload from "../../../../assets/icons/upload.svg";
import Button from "../../../../components/Button/Button";
import Select from "../../../../components/Select/Select";
import { FILE_TYPES } from "../../../../lib/constants";
import IconBadge from "../IconBadge/IconBadge";

export default function UploadZone({ onFiles }) {
  const inputRef = useRef(null);
  const [fileType, setFileType] = useState("reference");
  const [dragging, setDragging] = useState(false);

  const browse = (e) => {
    const picked = [...e.target.files];
    e.target.value = "";
    onFiles(picked, fileType);
  };

  const drop = (e) => {
    e.preventDefault();
    setDragging(false);
    onFiles([...e.dataTransfer.files], fileType);
  };

  return (
    <div
      className={`upload-zone${dragging ? " upload-zone-active" : ""}`}
      onDragLeave={() => setDragging(false)}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDrop={drop}
    >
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
