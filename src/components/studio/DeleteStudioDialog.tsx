"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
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

const API_URL = "http://localhost:8000";

export function DeleteStudioDialog({ studio }: { studio: IStudio }) {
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
      const res = await fetch(`${API_URL}/studio/${studio._id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Failed to delete studio: ${res.status}`);
      }

      setOpen(false);
      router.push("/studios");
    } catch (err) {
      console.error("Studio delete error:", err);
      setError("Could not delete this studio. Please try again.");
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
            {deleting ? "Deleting..." : "Delete studio"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteStudioDialog;
