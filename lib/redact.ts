import type { EventItem, Offer } from "./types";

// What a signed-out visitor gets. The server removes the details itself, so they never reach the browser.
export const lockEvent = (e: EventItem): EventItem => ({
  ...e, place: "", link: "", note: "", owner_name: "", photos: [], my_vote: null, my_r: [], mine: false, locked: true,
});

export const lockOffer = (o: Offer): Offer => ({
  ...o, note: "", owner_name: "", place: "", my_ping: null, pings: [], mine: false, locked: true,
});
