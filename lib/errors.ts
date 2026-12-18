/** An error whose message is safe to show to the person using the app. */
export class UserError extends Error {}

/** The person must sign in ("signin") or choose a display name ("name") first. */
export class AuthError extends UserError {
  constructor(message: string, readonly code: "signin" | "name") {
    super(message);
  }
}

/** Shown as a plain "not found", so /admin looks like it does not exist to everyone else. */
export class NotFound extends Error {}
