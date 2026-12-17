// Browser helpers.
export class ApiError extends Error {
  constructor(message: string, readonly status = 0, readonly code = "") {
    super(message);
  }
}

// The sign-in code plugs these in, so every request carries the person's token.
let tokenProvider: (() => Promise<string | null>) | null = null;
let authHandler: ((code: "signin" | "name") => void) | null = null;
export const setTokenProvider = (fn: typeof tokenProvider) => { tokenProvider = fn; };
export const setAuthHandler = (fn: typeof authHandler) => { authHandler = fn; };

export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isPhoto = body instanceof Blob;
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = isPhoto ? "image/jpeg" : "application/json";
  const token = await tokenProvider?.().catch(() => null);
  if (token) headers.Authorization = `Bearer ${token}`;
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      cache: "no-store",
      headers,
      body: body === undefined ? undefined : isPhoto ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Check your network and try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (data?.code === "signin" || data?.code === "name") authHandler?.(data.code);
    throw new ApiError(data?.error ?? "Server no respond well. Try again.", response.status, data?.code ?? "");
  }
  return data as T;
}

/** Shrinks a photo on the phone. Redrawing it also removes the GPS data hidden in the file. */
export async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  const image = new Image();
  try {
    image.src = url;
    await image.decode();
  } finally {
    URL.revokeObjectURL(url);
  }
  const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No photo"))), "image/jpeg", 0.7),
  );
}

export function load<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export function keep(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing: the setting is simply not remembered.
  }
}
