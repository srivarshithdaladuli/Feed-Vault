
import type { Metadata } from "next";
import AuthForm from "@/app/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign In | FeedVault",
  description: "Sign in to your FeedVault account.",
};

export default function SigninPage() {
  return <AuthForm mode="signin" />;
}
