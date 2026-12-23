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
  owner_name: string;
  /** True when a signed-out visitor is looking: the exact place, note, photos and name are hidden. */
  locked?: boolean;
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
  hours: 1 | 3 | 6 | 12 | 24;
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
  locked?: boolean;
}

export interface Notice {
  id: string;
  text: string;
  /** The food post or event this is about. */
  offer_id: string | null;
  /** "chat" notices carry a request (ping) id in offer_id. */
  kind: "offer" | "event" | "chat";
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

// Admin
export interface Overview {
  totals: {
    events: number; events_live: number; offers: number; offers_open: number;
    pings: number; approved: number; photos: number; people: number;
  };
  connections: {
    id: string; what: string; kind: OfferKind; state: string; area: string;
    poster: string; requester: string; status: PingStatus; message: string; messages: number; created_at: string;
  }[];
  reported_chats: { id: string; what: string; poster: string; requester: string; messages: number }[];
  reported_events: { id: string; title: string; owner: string; state: string; reports: number; hidden: boolean }[];
  reported_offers: { id: string; title: string; owner: string; state: string; reports: number; hidden: boolean }[];
  reported_photos: { id: string; url: string; title: string; reports: number; hidden: boolean }[];
  events: {
    id: string; title: string; owner: string; state: string; area: string; starts: string; ends: string;
    going: number; photos: number; reports: number; created_at: string;
  }[];
  offers: {
    id: string; kind: OfferKind; what: string; owner: string; state: string; area: string;
    status: "open" | "closed"; expires_at: string; pings: number; reports: number; created_at: string;
  }[];
  people: { name: string; posts: number; requests: number; last: string }[];
}

export type AdminKind = "event" | "offer" | "photo" | "chat";

// Chat between the poster of a food post and the one person they approved
export interface ChatMessage { id: string; mine: boolean; name: string; body: string; created_at: string }
export interface Chat { what: string; other: string; open: boolean; reported: boolean; messages: ChatMessage[] }
export interface AdminChatMessage { id: string; name: string; body: string; created_at: string }
