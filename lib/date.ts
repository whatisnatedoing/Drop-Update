// Dates are plain YYYY-MM-DD strings. Names are written out here so the server
// and the browser always render the same text.
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** A party day runs until 5am Nigeria time (UTC+1), so it is 4 hours behind UTC. */
export const partyDay = (t: number = Date.now()) => new Date(t - 4 * 3600e3).toISOString().slice(0, 10);

/** The ordinary calendar date in Nigeria. */
export const calendarDay = (t: number = Date.now()) => new Date(t + 3600e3).toISOString().slice(0, 10);

export const addDays = (d: string, n: number) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);

export const daysBetween = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 864e5;

/** Friday to Sunday. On a weekend day it starts from today. */
export function weekend(today: string): [string, string] {
  const dow = new Date(today).getUTCDay();
  if (dow === 0) return [today, today];
  return [dow >= 5 ? today : addDays(today, 5 - dow), addDays(today, 7 - dow)];
}

export const weekdayName = (d: string) => DAYS[new Date(d).getUTCDay()];
export const dayMonth = (d: string) => `${new Date(d).getUTCDate()} ${MONTHS[new Date(d).getUTCMonth()]}`;

export function clock(t: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`;
}
