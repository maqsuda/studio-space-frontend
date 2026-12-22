import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Register | StudioSpace",
  description: "Create your StudioSpace account.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
