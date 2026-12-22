"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/auth-client";

function GoogleIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.27-4.74 3.27-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.15-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.85 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.35-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.95l3.67-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.67 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

export function GoogleAuthButton({
  callbackURL = "/dashboard",
  disabled = false,
}: {
  callbackURL?: string;
  disabled?: boolean;
}) {
  const [redirecting, setRedirecting] = useState(false);

  const handleGoogleSignIn = async () => {
    setRedirecting(true);

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL,
        // Send OAuth failures back to this auth page so they can be shown as a toast.
        errorCallbackURL: window.location.pathname,
      });

      if (error) {
        const message =
          error.status === 404
            ? "Google sign-in isn't configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable it."
            : (error.message ??
              "Could not start Google sign-in. Please try again.");
        toast.error(message);
        setRedirecting(false);
      }
      // On success the browser is redirected to Google, so keep the loading state.
    } catch (err) {
      console.error("Google sign-in error:", err);
      toast.error("Could not start Google sign-in. Please try again.");
      setRedirecting(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleGoogleSignIn}
      disabled={disabled || redirecting}
      className="h-10 w-full rounded-lg border-border bg-white text-sm font-medium text-foreground hover:bg-[#F7F3FC]"
    >
      {redirecting ? (
        <>
          <Loader2 aria-hidden className="animate-spin" />
          Connecting to Google...
        </>
      ) : (
        <>
          <GoogleIcon />
          Continue with Google
        </>
      )}
    </Button>
  );
}

export default GoogleAuthButton;
