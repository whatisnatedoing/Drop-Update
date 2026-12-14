// Browser helpers.
export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isPhoto = body instanceof Blob;
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      cache: "no-store",
      headers: body === undefined ? undefined : { "Content-Type": isPhoto ? "image/jpeg" : "application/json" },
      body: body === undefined ? undefined : isPhoto ? body : JSON.stringify(body),
    });
  } catch {
    throw new Error("Check your network and try again.");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error ?? "Server no respond well. Try again.");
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

export function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#ffcf00", "#0c6b43", "#d63a20", "#121210"];
  for (let i = 0; i < 50; i++) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.background = colors[i % colors.length];
    document.body.append(bit);
    bit.animate(
      [{ transform: "none" }, { transform: `translate(${Math.random() * 80 - 40}px,105vh) rotate(${Math.random() * 900}deg)` }],
      { duration: 1200 + Math.random() * 1200, easing: "ease-in" },
    ).onfinish = () => bit.remove();
  }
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
