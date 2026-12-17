import { useEffect, useState } from "react";
import { Download, FileImage, RefreshCw } from "lucide-react";
import UploadZone from "../components/UploadZone";
import { processImage, downloadBlob, formatBytes } from "../utils/imageProcessing";

export default function ImageTool({ mode, t }) {
  const [file, setFile] = useState(null);
  const [quality, setQuality] = useState(80);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [format, setFormat] = useState("image/webp");
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState("");
  const [resultPreview, setResultPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
      if (resultPreview) URL.revokeObjectURL(resultPreview);
    };
  }, [preview, resultPreview]);

  const selectFile = selected => {
    if (!selected?.type.startsWith("image/")) {
      setError(t.workspace.invalid);
      return;
    }
    if (selected.size > 30 * 1024 * 1024) {
      setError(t.workspace.tooLarge);
      return;
    }
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setResultPreview("");
    setError("");
    setWidth(800);
    setHeight(600);
  };

  const handleProcess = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const processed = await processImage(file, {
        mode,
        quality: quality / 100,
        width,
        height,
        format
      });
      setResult(processed);
      setResultPreview(URL.createObjectURL(processed.blob));
    } catch (err) {
      setError(err.message || t.workspace.invalid);
    } finally {
      setLoading(false);
    }
  };

  const extension = result?.format === "image/jpeg" ? "jpg" : result?.format.split("/")[1] || "png";

  return (
    <div className="workspace">
      {!file ? <UploadZone onFile={selectFile} t={t} /> : (
        <div className="editor-panel">
          <div className="file-info">
            <FileImage size={24} className="purple-icon" />
            <div className="file-details"><strong>{file.name}</strong><p>{formatBytes(file.size)}</p></div>
            <button className="text-button" onClick={() => {
              setFile(null);
              setResult(null);
              setPreview("");
              setResultPreview("");
              setError("");
            }}>{t.workspace.change}</button>
          </div>

          <div className="preview-grid">
            <div className="preview-box"><span>{t.workspace.original}</span><img src={preview} alt="Original preview" /></div>
            {resultPreview && <div className="preview-box"><span>{t.workspace.result}</span><img src={resultPreview} alt="Processed preview" /></div>}
          </div>

          {mode === "compress" && (
            <div className="field">
              <label>{t.workspace.quality}: <strong>{quality}%</strong></label>
              <input type="range" min="10" max="100" value={quality} onChange={event => setQuality(Number(event.target.value))} />
            </div>
          )}

          {mode === "resize" && (
            <div className="dimensions">
              <div className="field"><label>{t.workspace.width}</label><input type="number" min="1" max="10000" value={width} onChange={event => setWidth(event.target.value)} /></div>
              <div className="field"><label>{t.workspace.height}</label><input type="number" min="1" max="10000" value={height} onChange={event => setHeight(event.target.value)} /></div>
            </div>
          )}

          {mode !== "resize" && (
            <div className="field">
              <label>{t.workspace.format}</label>
              <select value={format} onChange={event => setFormat(event.target.value)}>
                <option value="image/webp">WEBP</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
              </select>
            </div>
          )}

          <p className="privacy-note">{t.workspace.privacy}</p>
          <button className="primary-button full-button" onClick={handleProcess} disabled={loading}>
            {loading ? <><RefreshCw className="spin" size={17} /> {t.workspace.processing}</> : t.workspace.process}
          </button>

          {error && <p className="error-text" role="alert">{error}</p>}

          {result && (
            <div className="result-panel">
              <h3>{t.workspace.success}</h3>
              <p>{result.width} × {result.height}px · {formatBytes(result.resultSize)}</p>
              <p>{t.workspace.saved}: {result.resultSize <= result.originalSize
                ? `${((1 - result.resultSize / result.originalSize) * 100).toFixed(1)}% smaller`
                : `${((result.resultSize / result.originalSize - 1) * 100).toFixed(1)}% larger`}</p>
              <button className="primary-button full-button" onClick={() => downloadBlob(result.blob, `toolsy-image.${extension}`)}>
                <Download size={18} /> {t.workspace.download}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}