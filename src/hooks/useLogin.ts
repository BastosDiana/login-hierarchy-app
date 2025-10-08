import { useState } from "react";
import { SECRET_URL, USERS_URL } from "../constants/firebase";
import type { User } from "../types/user";

export type LoginErrorType = null | "not-found" | "server-error";

export const useLogin = () => {
  const [loginError, setLoginError] = useState<LoginErrorType>(null);
  const [loading, setLoading] = useState(false);

  const login = async (secret: string): Promise<User | null> => {
    try {
      setLoading(true);
      setLoginError(null);

      const secretResponse = await fetch(SECRET_URL(secret));
      const userId = await secretResponse.json();

      const usersResponse = await fetch(USERS_URL);
      const users: User[] = await usersResponse.json();

      const foundUser = users.find((user) => user.id === userId);

      if (!foundUser) {
        setLoginError("not-found");
        return null;
      }

      return foundUser;
    } catch (err) {
      console.error("Login failed:", err);
      setLoginError("server-error");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loginError, setLoginError, loading };
};
