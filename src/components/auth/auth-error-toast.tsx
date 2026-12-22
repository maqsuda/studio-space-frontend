"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

const ERROR_MESSAGES: Record<string, string> = {
  account_not_linked:
    "An account with this email already exists. Log in with your password, then connect Google from your account.",
  access_denied: "Google sign-in was cancelled.",
  state_mismatch: "Your sign-in session expired. Please try again.",
  invalid_code: "Google sign-in could not be completed. Please try again.",
  unable_to_get_user_info:
    "Could not read your Google profile. Please try again.",
  email_not_found:
    "Your Google account has no email address available. Please try another account.",
  oauth_provider_not_found: "Google sign-in is not configured yet.",
};

/**
 * Shows a toast when an OAuth callback redirects back with `?error=...`
 * and removes those params from the URL so a refresh doesn't repeat it.
 */
export function AuthErrorToast() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");

    if (!error) {
      return;
    }

    const description = params.get("error_description");
    const message =
      ERROR_MESSAGES[error] ??
      description ??
      "Authentication failed. Please try again.";

    toast.error(message);

    params.delete("error");
    params.delete("error_description");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }, []);

  return null;
}

export default AuthErrorToast;
