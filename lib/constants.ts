import type { Entry, Food, ReactionKind } from "./types";

export const STATES = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];

export const TYPES = ["Party", "Festival", "Concert", "Wedding", "Church / carol", "Food fair", "Giveaway", "Other"];

export const FOOD: Record<Food, string> = { food: "Food dey", drinks: "Drinks only", paid: "Come with your money" };

export const ENTRY: Record<Entry, string> = { free: "Free entry", ticket: "Ticket", invite: "Invite only" };

export const REACTIONS: [Exclude<ReactionKind, "go">, string][] = [
  ["fire", "Vibe mad"],
  ["food", "Food sweet"],
  ["dance", "Dancing"],
  ["queue", "Long queue"],
];

export const LEVELS: [number, string][] = [[0, "JJC"], [3, "Outside"], [10, "Odogwu of Enjoyment"], [25, "Chairman of Chairmen"]];
