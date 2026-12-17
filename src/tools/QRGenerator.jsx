import { useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";

export default function QRGenerator({ t }) {
  const [value, setValue] = useState("");
  const [qr, setQr] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!value.trim()) {
      setError(t.workspace.enterText);
      return;
    }
    try {
      const image = await QRCode.toDataURL(value.trim(), {
        width: 600,
        margin: 2,
        errorCorrectionLevel: "H",
        color: { dark: "#241746", light: "#FFFFFF" }
      });
      setQr(image);
      setError("");
    } catch {
      setError("Unable to generate QR code. Please try again.");
    }
  };

  return (
    <div className="qr-workspace">
      <div className="qr-input-area">
        <div className="tool-icon"><QrCode size={25} /></div>
        <label htmlFor="qr-text">{t.workspace.text}</label>
        <textarea id="qr-text" value={value} onChange={event => setValue(event.target.value)} placeholder="https://example.com" rows={4} />
        <button className="primary-button full-button" onClick={generate}>{t.workspace.generate}</button>
        {error && <p className="error-text" role="alert">{error}</p>}
      </div>
      <div className="qr-result">
        {qr ? <>
          <img src={qr} alt="Generated QR code" />
          <a className="primary-button" href={qr} download="toolsy-qr-code.png"><Download size={18} /> {t.workspace.download}</a>
        </> : <div className="qr-placeholder"><QrCode size={54} /><p>Your QR code will appear here</p></div>}
      </div>
    </div>
  );
}