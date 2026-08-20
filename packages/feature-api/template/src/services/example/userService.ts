import { api } from "@/lib/api";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

/** Example service demonstrating a simple GET collection. */
export const userService = {
  list(): Promise<User[]> {
    return api.get<User[]>("/users");
  },

  get(id: number): Promise<User> {
    return api.get<User>(`/users/${id}`);
  },
};
