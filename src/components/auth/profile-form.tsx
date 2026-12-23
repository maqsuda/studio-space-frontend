"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  Loader2,
  Mail,
  RotateCcw,
  Save,
  Trash2,
  User,
} from "lucide-react";
import toast from "react-hot-toast";
import { getInitials } from "@/components/auth/user-avatar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateUser, useSession } from "@/lib/auth-client";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const AVATAR_SIZE = 256;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 60;

type ProfileUser = {
  name: string;
  email: string;
  image: string | null;
};

function createAvatarDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new window.Image();

    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = AVATAR_SIZE;
        canvas.height = AVATAR_SIZE;

        const context = canvas.getContext("2d");
        if (!context) {
          throw new Error("Canvas is not supported in this browser.");
        }

        // Fill first so transparent images don't turn black in JPEG output.
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);

        // Center-crop the image to a square before drawing it.
        const side = Math.min(image.naturalWidth, image.naturalHeight);
        const sourceX = (image.naturalWidth - side) / 2;
        const sourceY = (image.naturalHeight - side) / 2;

        context.drawImage(
          image,
          sourceX,
          sourceY,
          side,
          side,
          0,
          0,
          AVATAR_SIZE,
          AVATAR_SIZE,
        );

        resolve(canvas.toDataURL("image/jpeg", 0.86));
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not read that image file."));
    };

    image.src = objectUrl;
  });
}

function ProfileEditor({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const { refetch } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState<string | null>(user.image);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [processingImage, setProcessingImage] = useState(false);

  const trimmedName = name.trim();
  const isDirty =
    trimmedName !== user.name || (image ?? null) !== (user.image ?? null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset so choosing the same file again still triggers onChange.
    event.target.value = "";

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("Image must be 2 MB or smaller.");
      return;
    }

    setProcessingImage(true);

    try {
      const dataUrl = await createAvatarDataUrl(file);
      setImage(dataUrl);
    } catch (err) {
      console.error("Profile image processing error:", err);
      toast.error("Could not process that image. Please try another file.");
    } finally {
      setProcessingImage(false);
    }
  };

  const handleReset = () => {
    setName(user.name);
    setImage(user.image);
    setError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (trimmedName.length < MIN_NAME_LENGTH) {
      const message = `Username must be at least ${MIN_NAME_LENGTH} characters long.`;
      setError(message);
      toast.error(message);
      return;
    }

    if (trimmedName.length > MAX_NAME_LENGTH) {
      const message = `Username must be ${MAX_NAME_LENGTH} characters or fewer.`;
      setError(message);
      toast.error(message);
      return;
    }

    const nameChanged = trimmedName !== user.name;
    const imageChanged = (image ?? null) !== (user.image ?? null);

    if (!nameChanged && !imageChanged) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      let nextImage = image;

      if (imageChanged) {
        const response = await fetch("/api/profile/avatar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: image ?? null }),
        });
        const payload = (await response.json().catch(() => null)) as
          | { image?: string | null; error?: string }
          | null;

        if (!response.ok) {
          const message =
            payload?.error ??
            "Could not update your profile photo. Please try again.";
          setError(message);
          toast.error(message);
          return;
        }

        nextImage = payload?.image ?? null;
        setImage(nextImage);
      }

      if (nameChanged) {
        const { error: updateError } = await updateUser({
          name: trimmedName,
        });

        if (updateError) {
          const message =
            updateError.message ??
            "Could not update your profile. Please try again.";
          setError(message);
          toast.error(message);
          try {
            await refetch();
          } catch {
            // Ignore refresh errors after a failed update.
          }
          router.refresh();
          return;
        }
      }

      setName(trimmedName);
      toast.success("Profile updated successfully.");
      await refetch();
      router.refresh();
    } catch (err) {
      console.error("Profile update error:", err);
      const message = "Could not reach the server. Please try again.";
      setError(message);
      toast.error(message);
      try {
        await refetch();
      } catch {
        // Ignore refresh errors after a failed update.
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-[#A66BD2] uppercase">
        Your account
      </p>
      <h1 className="mt-2 text-3xl font-light tracking-tight text-foreground">
        Profile
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Update the name and photo shown across StudioSpace.
      </p>

      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="relative">
          <Avatar className="size-24 text-2xl ring-4 ring-[#A66BD2]/15">
            {image ? (
              <AvatarImage src={image} alt={name || "Profile photo"} />
            ) : null}
            <AvatarFallback className="bg-[#A66BD2] text-2xl font-semibold text-white">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>

          {processingImage ? (
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 text-white">
              <Loader2 aria-label="Processing image" className="size-6 animate-spin" />
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={processingImage || saving}
            className="rounded-lg"
          >
            <Camera aria-hidden />
            {image ? "Change photo" : "Upload photo"}
          </Button>
          {image ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setImage(null)}
              disabled={processingImage || saving}
              className="rounded-lg text-muted-foreground hover:text-destructive"
            >
              <Trash2 aria-hidden />
              Remove
            </Button>
          ) : null}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={handleFileChange}
          />
        </div>

        <p className="text-center text-xs text-muted-foreground">
          JPG, PNG, WebP or GIF up to 2 MB. We&apos;ll crop and resize it for
          you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="profile-username">Username</Label>
          <div className="relative">
            <User
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="profile-username"
              type="text"
              autoComplete="username"
              required
              minLength={MIN_NAME_LENGTH}
              maxLength={MAX_NAME_LENGTH}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your username"
              className="h-10 pl-9"
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="profile-email">Email</Label>
          <div className="relative">
            <Mail
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="profile-email"
              type="email"
              value={user.email}
              readOnly
              disabled
              className="h-10 pl-9"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Email is managed by your sign-in method and can&apos;t be changed
            here.
          </p>
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <Button
            type="submit"
            disabled={saving || processingImage || !isDirty}
            className="h-10 flex-1 bg-[#A66BD2] text-white hover:bg-[#714EAA]"
          >
            {saving ? (
              <>
                <Loader2 aria-hidden className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save aria-hidden />
                Save changes
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={!isDirty || saving || processingImage}
            className="h-10 rounded-lg"
          >
            <RotateCcw aria-hidden />
            Reset
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 font-semibold text-[#714EAA] transition-colors hover:text-[#A66BD2] hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Back to Dashboard
        </Link>
      </p>
    </div>
  );
}

export function ProfileForm() {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) {
    return null;
  }

  return (
    <ProfileEditor
      key={user.id}
      user={{
        name: user.name ?? "",
        email: user.email,
        image: user.image ?? null,
      }}
    />
  );
}

export default ProfileForm;
