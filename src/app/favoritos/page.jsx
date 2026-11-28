"use client";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { useApp } from "@/store/useApp";
import LivroCard from "@/components/LivroCard";

export default function Favoritos() {
  const favoritos = useApp((s) => s.favoritos);
  const { data: livros = [] } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const meusFavoritos = livros.filter((l) => favoritos.includes(l.id));

  return (
    <div>
      <h1>Favoritos</h1>
      {meusFavoritos.length === 0 && <p>Você ainda não favoritou nenhum livro.</p>}
      <div className="lista">
        {meusFavoritos.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </div>
  );
}
