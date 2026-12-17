import { useRef, useState } from "react";
import { UploadCloud, Image as ImageIcon } from "lucide-react";

export default function UploadZone({ onFile, t }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const acceptFile = file => {
    if (file) onFile(file);
  };

  return (
    <div
      className={`upload-zone ${dragging ? "is-dragging" : ""}`}
      onDragOver={event => { event.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={event => {
        event.preventDefault();
        setDragging(false);
        acceptFile(event.dataTransfer.files?.[0]);
      }}
      onClick={() => inputRef.current?.click()}
      onKeyDown={event => {
        if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
      }}
      role="button"
      tabIndex={0}
      aria-label={t.workspace.upload}
    >
      <div className="upload-icon"><UploadCloud size={30} /></div>
      <h3>{t.workspace.upload}</h3>
      <p>{t.workspace.drag}</p>
      <button type="button" className="primary-button" onClick={event => {
        event.stopPropagation();
        inputRef.current?.click();
      }}>
        <ImageIcon size={17} /> {t.workspace.browse}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/bmp"
        hidden
        onChange={event => {
          acceptFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </div>
  );
}