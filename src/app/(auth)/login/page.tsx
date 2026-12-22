import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Login | StudioSpace",
  description: "Log in to your StudioSpace account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
