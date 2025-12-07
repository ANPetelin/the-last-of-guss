import { create } from "zustand";
import { loginApi, logoutApi, User } from "../api";

type AuthState = {
  user: User | null;
  login: (name: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  login: async (name, password) => {
    const user = await loginApi(name, password);
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },
  logout: async () => {
    await logoutApi();
    localStorage.removeItem("user");
    set({ user: null });
  },
}));
