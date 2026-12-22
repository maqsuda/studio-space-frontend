"use client";
import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { SiAndroidstudio } from "react-icons/si";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const categories = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

const initialForm = {
  title: "",
  category: "",
  hourlyRate: "",
  securityDeposit: "",
  maxCapacity: "",
  location: "",
  imageUrl: "",
  amenitiesList: "",
  detailedOverview: "",
  userName: "",
  email: "",
};

export default function AddStudioPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("http://localhost:8000/add-studio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          userName: user?.name ?? form.userName,
          email: user?.email ?? form.email,
          ownerEmail: user?.email ?? form.email,
        }),
      });

      if (!res.ok) {
        throw new Error(`Failed to add studio: ${res.status}`);
      }

      const saved = (await res.json()) as {
        acknowledged?: boolean;
        insertedId?: string;
      };

      if (saved.acknowledged === false || !saved.insertedId) {
        throw new Error("The studio was not saved to MongoDB.");
      }

      toast.success("Studio added successfully!");
      setForm(initialForm);
      router.push("/my-listings");
      router.refresh();
    } catch (err) {
      console.error("Add studio error:", err);
      toast.error("Could not add the studio. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-light tracking-tight text-foreground md:text-5xl text-center">
          Add New Studio
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-sm border border-border bg-white p-8 shadow-sm"
        >
          <div className="grid gap-5">
            {/*  Category +HourlyRate */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex items-center py-5 gap-2">
                <Label htmlFor="userName">User Name :</Label>
                <Label htmlFor="userName">{user?.name ?? "Guest"}</Label>
              </div>
              <div className="flex items-center py-5 gap-2">
                <Label htmlFor="email">Email :</Label>
                <Label htmlFor="email">{user?.email ?? "Not signed in"}</Label>
              </div>
            </div>

            {/* Title */}
            <div className="grid gap-2">
              <Label htmlFor="name">Title</Label>
              <Input
                id="name"
                placeholder="Bali Paradise"
                value={form.title}
                onChange={(event) => update("title", event.target.value)}
                required
              />
            </div>

            {/*  Category +HourlyRate */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(value) => update("category", value ?? "")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Photo Studio" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Hourly Rate ($)</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="e.g, 1199"
                  value={form.hourlyRate}
                  onChange={(event) => update("hourlyRate", event.target.value)}
                  required
                  min="0"
                />
              </div>
            </div>

            {/* Price + Duration */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="securityDeposit">Security Deposit ($)</Label>
                <Input
                  id="securityDeposit"
                  type="number"
                  placeholder="e.g., 1299"
                  value={form.securityDeposit}
                  onChange={(event) =>
                    update("securityDeposit", event.target.value)
                  }
                  required
                  min="0"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="maxCapacity">Max Capacity</Label>
                <Input
                  id="maxCapacity"
                  placeholder="e.g, 1999"
                  value={form.maxCapacity}
                  onChange={(event) =>
                    update("maxCapacity", event.target.value)
                  }
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div className="grid gap-2">
              <Label htmlFor="location">Location/Address</Label>
              <Input
                id="location"
                value={form.location}
                onChange={(event) => update("location", event.target.value)}
                required
              />
            </div>

            {/* Image URL */}
            <div className="grid gap-2">
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                type="url"
                placeholder="https://example.com/image.jpg"
                value={form.imageUrl}
                onChange={(event) => update("imageUrl", event.target.value)}
                required
              />
            </div>

            {/* Detailed Overview */}
            <div className="grid gap-2">
              <Label htmlFor="detailedOverview">Detailed Overview</Label>
              <Textarea
                id="detailedOverview"
                placeholder="Describe the travel experience..."
                className="min-h-36"
                value={form.detailedOverview}
                onChange={(event) =>
                  update("detailedOverview", event.target.value)
                }
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setForm(initialForm)}
              className="border-destructive/30 bg-background text-destructive hover:bg-destructive/5 hover:text-destructive"
            >
              <Trash2 />
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-[#00A8E8] text-white hover:bg-[#0095d1]"
            >
              {submitting ? (
                <>
                  <Loader2 aria-hidden className="animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <SiAndroidstudio />
                  Add Studio
                </>
              )}
            </Button>
          </div>
        </form>
    </div>
  );
}
