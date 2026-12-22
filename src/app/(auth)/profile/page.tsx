import type { Metadata } from "next";
import { AuthGuard } from "@/components/auth/auth-guard";
import { ProfileForm } from "@/components/auth/profile-form";

export const metadata: Metadata = {
  title: "My Profile | StudioSpace",
  description: "Manage your StudioSpace username and profile photo.",
};

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileForm />
    </AuthGuard>
  );
}
