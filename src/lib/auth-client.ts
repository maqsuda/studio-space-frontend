import { createAuthClient } from "better-auth/react";

/**
 * Runs in the browser against the same origin, so requests go to
 * `/api/auth/*` and cookies are set on the current host.
 */
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession, updateUser } =
  authClient;
