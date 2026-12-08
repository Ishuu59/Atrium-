/** Shrink a photo to a small JPEG data URL before it is stored. */
export function compressImage(file: File): Promise<string> {
  if (file.size > 8_000_000) {
    return Promise.reject(new Error("Choose a photo under 8 MB."));
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const data = render(img, 1280, 0.72);
      resolve(data.length > 200_000 ? render(img, 960, 0.55) : data);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That photo could not be read. Try a JPG or PNG."));
    };
    img.src = url;
  });
}

function render(img: HTMLImageElement, maxEdge: number, quality: number): string {
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser could not prepare the photo.");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}
