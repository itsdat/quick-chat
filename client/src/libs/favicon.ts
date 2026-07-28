// src/libs/favicon.ts
let originalFaviconImage: HTMLImageElement | null = null;

const getFaviconLink = (): HTMLLinkElement => {
  let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  return link;
};

const loadOriginalFavicon = (): Promise<HTMLImageElement> => {
  return new Promise((resolve) => {
    if (originalFaviconImage) {
      resolve(originalFaviconImage);
      return;
    }
    const link = getFaviconLink();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = link.href || "/favicon.ico";
    img.onload = () => {
      originalFaviconImage = img;
      resolve(img);
    };
  });
};

export const setFaviconBadge = async (count: number) => {
  const img = await loadOriginalFavicon();
  const size = 32;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Vẽ favicon gốc
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(img, 0, 0, size, size);

  if (count > 0) {
    const badgeText = count > 99 ? "99+" : String(count);
    const radius = badgeText.length > 2 ? 11 : 9;

    // Vẽ chấm đỏ tròn ở góc phải trên
    ctx.beginPath();
    ctx.arc(size - radius, radius, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#EF4444";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Vẽ số
    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeText, size - radius, size - radius + 1);
  }

  const link = getFaviconLink();
  link.href = canvas.toDataURL("image/png");
};

export const clearFaviconBadge = async () => {
  await setFaviconBadge(0);
};