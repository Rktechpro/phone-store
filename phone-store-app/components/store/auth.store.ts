import { create } from "zustand";
import { persist } from "zustand/middleware";
import { httpRequest } from "@/lib/httpRequest";
import { User } from "../types/types.auth";

interface AuthState {
  user: User | null;
  loading: boolean;
  hydrated: boolean;

  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
  setHydrated: (value: boolean) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      hydrated: false,

      setUser: (user) => set({ user }),

      setLoading: (loading) => set({ loading }),

      setHydrated: (hydrated) => set({ hydrated }),

      logout: async () => {
        set({ loading: true });

        try {
          await httpRequest.post("/auth/logout");
        } catch (error) {
          console.error("Logout error:", error);
        } finally {
          set({
            user: null,
            loading: false,
          });
        }
      },
    }),
    {
      name: "phone-store-auth",

      partialize: (state) =>
        ({
          user: state.user,
        }) as AuthState,

      skipHydration: true,

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
