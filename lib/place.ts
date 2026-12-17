/** People paste an address, a Maps link, or both together. */
export function splitPlace(raw: string) {
  const link = raw.match(/https:\/\/[^\s<>"]+/)?.[0] ?? "";
  const text = raw.replace(link, "").trim();
  return { link, text };
}

/** A link that opens the spot in a maps app. A pasted https link wins over a search. */
export function mapsUrl(raw: string, state: string) {
  const { link, text } = splitPlace(raw);
  return link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${text}, ${state}, Nigeria`)}`;
}
