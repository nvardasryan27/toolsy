import { Helmet } from "react-helmet-async";

export default function SEO({
  title = "Toolsy – Free Online Tools",
  description = "Use free online tools to compress, resize and convert images, and generate QR codes.",
  keywords = "free online tools, image compressor, image resizer, image converter, QR code generator"
}) {
  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}