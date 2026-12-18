import type { AdminChatMessage, AdminKind, Chat, EventItem, NewEvent, NewOffer, Notices, Offer, Overview, Person, ReactionKind, VoteKind } from "../types";

export interface Store {
  /** Everything here is keyed by account id now. The columns are still called "device". */
  feed(device: string): Promise<EventItem[]>;
  add(event: NewEvent, who: Person): Promise<void>;
  vote(id: string, device: string, kind: VoteKind): Promise<void>;
  react(id: string, who: Person, kind: ReactionKind): Promise<void>;
  report(id: string, device: string): Promise<void>;
  remove(id: string, device: string): Promise<void>;
  addPhoto(id: string, who: Person, bytes: Uint8Array): Promise<void>;
  reportPhoto(photoId: string, device: string): Promise<void>;
  removePhoto(photoId: string, device: string): Promise<void>;

  // Food sharing. These need a signed-in person, so they take a user id instead of a device.
  food(user: string): Promise<Offer[]>;
  addOffer(offer: NewOffer, who: Person): Promise<void>;
  ping(offerId: string, who: Person, message: string, place: string): Promise<void>;
  answer(pingId: string, user: string, approve: boolean, place: string): Promise<void>;
  cancelPing(pingId: string, user: string): Promise<void>;
  closeOffer(id: string, user: string): Promise<void>;
  removeOffer(id: string, user: string): Promise<void>;
  reportOffer(id: string, user: string): Promise<void>;
  notices(user: string): Promise<Notices>;
  markRead(user: string): Promise<void>;

  // Chat. Only the poster and the approved person can read or write.
  chat(user: string, pingId: string): Promise<Chat>;
  sendChat(who: Person, pingId: string, body: string): Promise<void>;
  reportChat(user: string, pingId: string): Promise<void>;

  // Admin and housekeeping
  overview(): Promise<Overview>;
  adminRemove(kind: AdminKind, id: string): Promise<void>;
  adminClear(kind: AdminKind, id: string): Promise<void>;
  adminChat(pingId: string): Promise<AdminChatMessage[]>;
  /** Deletes everything this account made or did. */
  eraseUser(user: string): Promise<void>;
  /** Old events, food posts and notifications. Safe to call often. */
  purge(): Promise<void>;
}
