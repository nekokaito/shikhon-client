"use client";

import { GoogleLogin } from "@react-oauth/google";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";
import useAuth from "@/hooks/useAuth";
import { getRedirectPath } from "@/lib/auth";

export default function GoogleLoginButton() {
  const { googleLogin } = useAuth();
  const router = useRouter();

  return (
    <GoogleLogin
      shape="pill"
      text="continue_with"
      onSuccess={async (response) => {
        if (!response.credential) {
          toast.error("Google credential is missing");
          return;
        }

        try {
          const user = await googleLogin(response.credential);

          toast.success("Login successful");
          router.replace(getRedirectPath(user.role));
        } catch (error) {
          const message = axios.isAxiosError(error)
            ? error.response?.data?.message
            : null;

          toast.error(message || "Google login failed");
        }
      }}
      onError={() => toast.error("Google login failed")}
    />
  );
}
