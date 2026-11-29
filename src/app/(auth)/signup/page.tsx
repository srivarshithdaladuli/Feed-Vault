
import type { Metadata } from "next";
import AuthForm from "@/app/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Create Account | FeedVault",
  description: "Join the FeedVault knowledge network.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
