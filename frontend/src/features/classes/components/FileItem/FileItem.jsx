/**
 * Feature: Uploaded file row
 * Purpose: Shows one uploaded assessment file, its category, upload status, and a remove action.
 * Flow: render file title and mapped type label -> show "Uploaded" chip -> Remove button calls onRemove with the file id.
 * State: none; file and onRemove come from props.
 * Dependencies: upload icon, Button, FILE_TYPES, IconBadge, FileItem.css.
 */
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
        {/* Translate the stored fileType key into its human-readable label. */}
        <p className="file-item-type">{FILE_TYPES[file.fileType]}</p>
      </div>
      <div className="file-item-actions">
        <span className="file-item-chip">✓ Uploaded</span>
        <Button variant="secondary" onClick={() => onRemove(file.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}
