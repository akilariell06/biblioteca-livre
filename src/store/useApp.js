import { create } from "zustand";

// Estado global: usuário logado e lista de favoritos
export const useApp = create((set) => ({
  user: null,
  favoritos: [],
  setUser: (user) => set({ user }),
  toggleFavorito: (id) =>
    set((s) => ({
      favoritos: s.favoritos.includes(id)
        ? s.favoritos.filter((f) => f !== id)
        : [...s.favoritos, id],
    })),
}));
