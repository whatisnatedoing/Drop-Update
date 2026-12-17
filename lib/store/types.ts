import type { EventItem, NewEvent, NewOffer, Notices, Offer, Person, ReactionKind, VoteKind } from "../types";

export interface Store {
  feed(device: string): Promise<EventItem[]>;
  add(event: NewEvent, device: string): Promise<void>;
  vote(id: string, device: string, kind: VoteKind): Promise<void>;
  react(id: string, device: string, kind: ReactionKind): Promise<void>;
  report(id: string, device: string): Promise<void>;
  remove(id: string, device: string): Promise<void>;
  addPhoto(id: string, device: string, bytes: Uint8Array): Promise<void>;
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
}
