
import { useParams, Link } from "react-router-dom";
import ImageTool from "../tools/ImageTool";
import QRGenerator from "../tools/QRGenerator";
import SEO from "../components/SEO";
import { ArrowLeft } from "lucide-react";

const toolRoutes = {
  "image-compressor": "compressor",
  "image-resizer": "resizer",
  "image-converter": "converter",
  "qr-code-generator": "qr",
};

const seoData = {
  compressor: {
    title: "Free Image Compressor Online | Toolsy",
    description:
      "Compress images online for free with Toolsy. Reduce image file size while maintaining quality. Fast and easy image compression.",
  },
  resizer: {
    title: "Free Image Resizer Online | Toolsy",
    description:
      "Resize images online for free. Set custom image dimensions quickly and easily with Toolsy.",
  },
  converter: {
    title: "Free Image Converter Online | Toolsy",
    description:
      "Convert images between JPG, PNG and WEBP formats online for free with Toolsy.",
  },
  qr: {
    title: "Free QR Code Generator Online | Toolsy",
    description:
      "Create QR codes online for free with Toolsy. Generate QR codes quickly and easily.",
  },
};

export default function ToolPage({ t }) {
  const { slug } = useParams();
  const toolId = toolRoutes[slug];

  if (!toolId) {
    return (
      <div className="not-found">
        <SEO
          title="Page Not Found | Toolsy"
          description="The page you are looking for could not be found."
        />
        <h2>404 — Page not found</h2>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  const item = t.tools[toolId];
  const seo = seoData[toolId];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
      />

      <section className="workspace-section">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          {t.nav.home}
        </Link>

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              TOOLSY WORKSPACE
            </span>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
          </div>
        </div>

        <div className="workspace-card">
          {toolId === "qr" ? (
            <QRGenerator t={t} />
          ) : (
            <ImageTool
              key={toolId}
              mode={
                toolId === "compressor"
                  ? "compress"
                  : toolId === "resizer"
                  ? "resize"
                  : "convert"
              }
              t={t}
            />
          )}
        </div>
      </section>
    </>
  );
}
