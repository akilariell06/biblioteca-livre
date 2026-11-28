"use client";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { excluir, listar } from "@/lib/api";
import { useApp } from "@/store/useApp";
import LivroCard from "@/components/LivroCard";

export default function Livros() {
  const user = useApp((s) => s.user);
  const queryClient = useQueryClient();

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const apagar = useMutation({
    mutationFn: (id) => excluir("Livro", id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["livros"] }),
  });

  return (
    <div>
      <h1>Livros</h1>
      {user && <Link href="/livros/novo" className="botao">Novo livro</Link>}
      {isLoading && <p>Carregando...</p>}
      <div className="lista">
        {livros.map((livro) => (
          <div key={livro.id}>
            <LivroCard livro={livro} />
            {user && (
              <>
                <Link href={`/livros/${livro.id}/editar`}>Editar</Link>{" "}
                <button onClick={() => apagar.mutate(livro.id)}>Excluir</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
