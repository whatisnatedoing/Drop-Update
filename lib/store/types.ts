import type { EventItem, NewEvent, ReactionKind, VoteKind } from "../types";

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
}
