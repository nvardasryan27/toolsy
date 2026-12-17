# Toolsy

A bilingual (English / Armenian) React + Vite starter for free browser-based tools.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Included tools
- Image compressor (quality + output format)
- Image resizer (custom dimensions)
- Image converter (WEBP / JPG / PNG)
- QR code generator

Image processing runs in the browser using Canvas. Files are not uploaded to a server.

## Notes
- The browser may not support every input/output image format.
- PNG is lossless, so the quality slider does not reduce PNG file size in the same way as JPEG or WEBP.
- This starter does not include hosting, a custom domain, analytics, or advertising approval. Those need to be configured separately.
