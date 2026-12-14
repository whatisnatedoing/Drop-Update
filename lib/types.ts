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
