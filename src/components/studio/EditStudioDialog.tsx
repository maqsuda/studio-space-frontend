"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { IStudio } from "@/lib/types/studio";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const API_URL = `${process.env.NEXT_PUBLIC_SERVER_URL}`;

type StudioForm = {
  title: string;
  category: string;
  hourlyRate: string;
  securityDeposit: string;
  maxCapacity: string;
  location: string;
  imageUrl: string;
  amenitiesList: string;
  detailedOverview: string;
};

function toForm(studio: IStudio): StudioForm {
  return {
    title: studio.title ?? "",
    category: studio.category ?? "",
    hourlyRate: studio.hourlyRate ?? "",
    securityDeposit: studio.securityDeposit ?? "",
    maxCapacity: studio.maxCapacity ?? "",
    location: studio.location ?? "",
    imageUrl: studio.imageUrl ?? "",
    amenitiesList: studio.amenitiesList ?? "",
    detailedOverview: studio.detailedOverview ?? "",
  };
}

export function EditStudioDialog({
  studio,
  label = "Edit",
  onUpdated,
}: {
  studio: IStudio;
  label?: string;
  onUpdated?: (studio: IStudio) => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<StudioForm>(() => toForm(studio));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof StudioForm, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleOpenChange = (next: boolean) => {
    if (saving) {
      return;
    }

    if (next) {
      setForm(toForm(studio));
      setError(null);
    }

    setOpen(next);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const token = await getTokenFromClient();

      const res = await fetch(`${API_URL}/studio/${studio._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`Failed to update studio: ${res.status}`);
      }

      onUpdated?.({ ...studio, ...form });
      toast.success("Studio updated successfully.");
      setOpen(false);
      router.refresh();
    } catch (err) {
      console.error("Studio update error:", err);
      const message = "Could not save your changes. Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button variant="outline" />}>
        <Pencil aria-hidden />
        {label}
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit studio</DialogTitle>
          <DialogDescription>
            Update the details guests see on this studio page.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="edit-title">Title</Label>
            <Input
              id="edit-title"
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              placeholder="Bali Paradise"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="edit-category">Category</Label>
              <Input
                id="edit-category"
                value={form.category}
                onChange={(event) => update("category", event.target.value)}
                placeholder="Photo Studio"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-hourlyRate">Hourly rate ($)</Label>
              <Input
                id="edit-hourlyRate"
                type="number"
                min="0"
                value={form.hourlyRate}
                onChange={(event) => update("hourlyRate", event.target.value)}
                placeholder="e.g., 1199"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="edit-securityDeposit">Security deposit ($)</Label>
              <Input
                id="edit-securityDeposit"
                type="number"
                min="0"
                value={form.securityDeposit}
                onChange={(event) =>
                  update("securityDeposit", event.target.value)
                }
                placeholder="e.g., 1299"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-maxCapacity">Max capacity</Label>
              <Input
                id="edit-maxCapacity"
                value={form.maxCapacity}
                onChange={(event) => update("maxCapacity", event.target.value)}
                placeholder="e.g., 12"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="edit-location">Location / address</Label>
            <Input
              id="edit-location"
              value={form.location}
              onChange={(event) => update("location", event.target.value)}
              placeholder="e.g., 21 Studio Lane, Dhaka"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="edit-imageUrl">Image URL</Label>
            <Input
              id="edit-imageUrl"
              type="url"
              value={form.imageUrl}
              onChange={(event) => update("imageUrl", event.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="edit-amenitiesList">Amenities</Label>
            <Input
              id="edit-amenitiesList"
              value={form.amenitiesList}
              onChange={(event) => update("amenitiesList", event.target.value)}
              placeholder="Lighting kit, Wi-Fi, Parking"
            />
            <p className="text-xs text-muted-foreground">
              Separate each amenity with a comma.
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="edit-detailedOverview">Detailed overview</Label>
            <Textarea
              id="edit-detailedOverview"
              className="min-h-28"
              value={form.detailedOverview}
              onChange={(event) =>
                update("detailedOverview", event.target.value)
              }
              placeholder="Describe the space, lighting and equipment..."
            />
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-[#A66BD2] text-white hover:bg-[#714EAA]"
            >
              {saving ? (
                <>
                  <Loader2 aria-hidden className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default EditStudioDialog;
