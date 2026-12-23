import api from "@/lib/axios";
import type { User } from "@/types/auth";

const profilePath = "/users/me";

export async function getProfile(): Promise<User> {
  const { data } = await api.get<User>(profilePath);
  return data;
}

export async function updateProfile(profile: {
  name: string;
  avatar_url: string | null;
}): Promise<User> {
  const { data } = await api.put<User>(profilePath, profile);
  return data;
}
