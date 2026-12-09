// Displays saved assessment-file metadata (title and type). The Remove button
// calls the parent callback; this component does not fetch or download files.
import "./FileItem.css";

import Button from "@shared/components/Button/Button";
import { FILE_TYPES } from "@shared/constants/constants";

import upload from "@/assets/icons/upload.svg";

import IconBadge from "../IconBadge/IconBadge";

export default function FileItem({ file, onRemove }) {
  return (
    <div className="file-item">
      <IconBadge src={upload} />
      <div className="file-item-text">
        <h3 className="file-item-title">{file.title}</h3>

        <p className="file-item-type">{FILE_TYPES[file.fileType]}</p>
      </div>
      <div className="file-item-actions">
        <span className="status-chip status-chip-pending">Uploaded</span>
        <Button variant="secondary" onClick={() => onRemove(file.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}
