import { useEffect, useState } from "react";
import { USERS_URL } from "../constants/firebase";
import type { User } from "../types/user";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(USERS_URL);
      const users: User[] = await res.json();
      setUsers(users);

      const storedId = localStorage.getItem("user");
      const id = storedId ? Number(storedId) : null;

      const currentUser = users.find((user) => user.id === id) ?? null;
      setCurrentUser(currentUser);
    } catch (err) {
      console.log("failing: ", err);
      setLoading(false);
      setError(new Error("Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    currentUser,
    refetch: fetchUsers,
    loading,
    error,
  };
};
