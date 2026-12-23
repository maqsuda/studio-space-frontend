"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { IStudio } from "@/lib/types/studio";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;

export function DeleteStudioDialog({
  studio,
  redirectTo = "/studios",
  onDeleted,
}: {
  studio: IStudio;
  redirectTo?: string | null;
  onDeleted?: (id: string) => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpenChange = (next: boolean) => {
    if (deleting) {
      return;
    }

    if (next) {
      setError(null);
    }

    setOpen(next);
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError(null);

    try {
      const token = await getTokenFromClient();
      const res = await fetch(`${API_URL}/studio/${studio._id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error(`Failed to delete studio: ${res.status}`);
      }

      toast.success("Studio deleted successfully.");
      setOpen(false);
      onDeleted?.(studio._id);

      if (redirectTo === null) {
        router.refresh();
      } else {
        router.push(redirectTo);
      }
    } catch (err) {
      console.error("Studio delete error:", err);
      const message = "Could not delete this studio. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline"
            className="border-destructive/30 bg-background text-destructive hover:bg-destructive/5 hover:text-destructive"
          />
        }
      >
        <Trash2 aria-hidden />
        Delete
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this studio?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently remove &ldquo;{studio.title}&rdquo; from
            StudioSpace. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleting}
            className="bg-[#A66BD2] text-white hover:bg-[#714EAA]"
          >
            {deleting ? (
              <>
                <Loader2 aria-hidden className="animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete studio"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteStudioDialog;
