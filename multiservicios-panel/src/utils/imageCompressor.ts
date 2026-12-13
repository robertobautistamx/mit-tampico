const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

const MAX_INPUT_BYTES = 12 * 1024 * 1024;

export interface CompressedImageResult {
  blob: Blob;
  extension: string;
  mimeType: string;
}

export function validateImageFile(file: File): void {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('INVALID_IMAGE_TYPE');
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('IMAGE_TOO_LARGE');
  }
}

export async function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.82,
): Promise<CompressedImageResult> {
  validateImageFile(file);

  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('IMAGE_DECODE_ERROR'));
      el.src = imageUrl;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height, 1));
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { blob: file, extension: file.type === 'image/png' ? 'png' : 'jpg', mimeType: file.type };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const outputMime = file.type === 'image/png' ? 'image/webp' : 'image/webp';
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((result) => resolve(result), outputMime, quality),
    );

    if (blob && blob.size > 0 && blob.size < file.size) {
      return { blob, extension: 'webp', mimeType: 'image/webp' };
    }

    const fallbackExt =
      file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    return { blob: file, extension: fallbackExt, mimeType: file.type };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}
