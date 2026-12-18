import type { Entry, Food } from "./types";

export const STATES = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];

export const TYPES = ["Party", "Festival", "Concert", "Wedding", "Church / carol", "Food fair", "Giveaway", "Other"];

export const FOOD: Record<Food, string> = { food: "Food available", drinks: "Drinks only", paid: "Food for sale" };

export const ENTRY: Record<Entry, string> = { free: "Free entry", ticket: "Ticket", invite: "Invite only" };

/** The colour key for each kind of event (see data-t in globals.css). */
export const TYPE_KEY: Record<string, string> = { "Party": "party", "Festival": "festival", "Concert": "concert", "Wedding": "wedding", "Church / carol": "church", "Food fair": "foodfair", "Giveaway": "giveaway" };
