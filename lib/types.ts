export type Food = "food" | "drinks" | "paid";
export type Entry = "free" | "ticket" | "invite";
export type VoteKind = "dey" | "don";
export type ReactionKind = "go" | "fire" | "food" | "dance" | "queue";

export interface NewEvent {
  title: string;
  type: string;
  state: string;
  area: string;
  place: string;
  link: string;
  starts: string; // YYYY-MM-DD
  ends: string;
  start_time: string; // HH:MM or ""
  food: Food;
  entry: Entry;
  note: string;
}

export interface Photo {
  id: string;
  url: string;
  mine: boolean;
}

export interface EventItem extends NewEvent {
  id: string;
  mine: boolean;
  dey: number;
  don: number;
  my_vote: VoteKind | null;
  r: Partial<Record<ReactionKind, number>>;
  my_r: ReactionKind[];
  photos: Photo[];
}

export interface Feed {
  events: EventItem[];
  practice: boolean;
}

// Food sharing
export type OfferKind = "have" | "need";
export type PingStatus = "pending" | "approved" | "declined" | "cancelled";

export interface NewOffer {
  kind: OfferKind;
  what: string;
  note: string;
  state: string;
  area: string;
  place: string; // private pickup spot, only shown to people the owner approves
  hours: 1 | 3 | 6;
}

export interface PingItem {
  id: string;
  from_name: string;
  message: string;
  place: string;
  status: PingStatus;
  created_at: string;
}

export interface Offer {
  id: string;
  kind: OfferKind;
  what: string;
  note: string;
  state: string;
  area: string;
  owner_name: string;
  created_at: string;
  expires_at: string;
  mine: boolean;
  place: string;
  my_ping: { id: string; status: PingStatus; place: string } | null;
  pings: PingItem[];
}

export interface Notice {
  id: string;
  text: string;
  offer_id: string | null;
  read: boolean;
  created_at: string;
}

export interface Notices {
  items: Notice[];
  unread: number;
}

/** A signed-in person. The name is what other people see. */
export interface Me {
  id: string;
  name: string | null;
}

export interface Person {
  id: string;
  name: string;
}
