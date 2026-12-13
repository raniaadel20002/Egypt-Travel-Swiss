export interface ReceiptLogoAsset {
  dataUrl: string;
  aspectRatio: number;
}

export interface ReceiptFontAssets {
  regularBase64: string;
  boldBase64: string;
}

const DEFAULT_LOGO_ASPECT_RATIO = 1198 / 1102;

let cachedLogoPromise: Promise<ReceiptLogoAsset | null> | null = null;
let cachedFontsPromise: Promise<ReceiptFontAssets | null> | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(buffer).toString("base64");
  }
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export async function loadReceiptLogoAsset(
  override?: ReceiptLogoAsset | null
): Promise<ReceiptLogoAsset | null> {
  if (override) return override;
  if (typeof window === "undefined") return null;

  if (!cachedLogoPromise) {
    cachedLogoPromise = (async () => {
      try {
        const response = await fetch("/logo-dark.png");
        if (!response.ok) return null;
        const buffer = await response.arrayBuffer();
        const base64 = arrayBufferToBase64(buffer);
        return {
          dataUrl: `data:image/png;base64,${base64}`,
          aspectRatio: DEFAULT_LOGO_ASPECT_RATIO,
        };
      } catch {
        return null;
      }
    })();
  }

  return cachedLogoPromise;
}

export async function loadReceiptFontAssets(
  override?: ReceiptFontAssets | null
): Promise<ReceiptFontAssets | null> {
  if (override) return override;
  if (typeof window === "undefined") return null;

  if (!cachedFontsPromise) {
    cachedFontsPromise = (async () => {
      try {
        const [regRes, boldRes] = await Promise.all([
          fetch("/fonts/lato-400.ttf"),
          fetch("/fonts/lato-700.ttf"),
        ]);
        if (!regRes.ok || !boldRes.ok) return null;
        const [regBuf, boldBuf] = await Promise.all([
          regRes.arrayBuffer(),
          boldRes.arrayBuffer(),
        ]);
        return {
          regularBase64: arrayBufferToBase64(regBuf),
          boldBase64: arrayBufferToBase64(boldBuf),
        };
      } catch {
        return null;
      }
    })();
  }

  return cachedFontsPromise;
}
