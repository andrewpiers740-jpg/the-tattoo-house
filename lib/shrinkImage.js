const SHRINK_ABOVE = 900 * 1024;
const MAX_DIMENSION = 2000;

/**
 * Re-encodes large photos in the browser before upload. Phone photos would otherwise
 * exceed the hosting request limit (4.5MB on Vercel). PDFs and small files pass through.
 */
export async function shrinkImage(file) {
  if (!file?.type?.startsWith('image/') || file.size <= SHRINK_ABOVE) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}
