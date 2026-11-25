import "./FileItem.css";

import upload from "../../../../assets/icons/upload.svg";
import Button from "../../../../components/Button/Button";
import { FILE_TYPES } from "../../../../lib/constants";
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
        <span className="file-item-chip">✓ Uploaded</span>
        <Button variant="secondary" onClick={() => onRemove(file.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}
