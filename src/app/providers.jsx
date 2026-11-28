"use client";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Parse from "@/lib/parse";
import { useApp } from "@/store/useApp";

export default function Providers({ children }) {
  const [queryClient] = useState(() => new QueryClient());
  const setUser = useApp((s) => s.setUser);

  // Se já existe um usuário logado no navegador, guarda no estado global
  useEffect(() => {
    const user = Parse.User.current();
    if (user) setUser({ id: user.id, email: user.get("email") });
  }, [setUser]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
