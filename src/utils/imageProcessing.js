const MAX_PIXELS = 40_000_000;

export async function processImage(file, options = {}) {
  const {
    mode = "compress",
    quality = 0.8,
    width,
    height,
    format = "image/webp"
  } = options;

  if (!(file instanceof Blob) || !file.type.startsWith("image/")) {
    throw new Error("Please select a valid image.");
  }

  const image = await createImageBitmap(file);
  try {
    let outputWidth = image.width;
    let outputHeight = image.height;

    if (mode === "resize") {
      outputWidth = Math.max(1, Math.min(10000, Math.round(Number(width) || image.width)));
      outputHeight = Math.max(1, Math.min(10000, Math.round(Number(height) || image.height)));
    }

    if (outputWidth * outputHeight > MAX_PIXELS) {
      throw new Error("Image dimensions are too large.");
    }

    const canvas = document.createElement("canvas");
    canvas.width = outputWidth;
    canvas.height = outputHeight;
    const context = canvas.getContext("2d", { alpha: format !== "image/jpeg" });

    if (!context) throw new Error("Canvas is not supported.");

    if (format === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, outputWidth, outputHeight);
    }

    context.drawImage(image, 0, 0, outputWidth, outputHeight);

    const outputFormat = mode === "resize" ? (file.type === "image/png" ? "image/png" : "image/jpeg") : format;
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        result => result ? resolve(result) : reject(new Error("This image format is not supported by your browser.")),
        outputFormat,
        Math.max(0.1, Math.min(1, quality))
      );
    });

    return {
      blob,
      width: outputWidth,
      height: outputHeight,
      originalSize: file.size,
      resultSize: blob.size,
      format: blob.type
    };
  } finally {
    image.close?.();
  }
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}