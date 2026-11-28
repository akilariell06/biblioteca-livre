"use client";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";

// Só exibe os autores dos livros cadastrados
export default function Autores() {
  const { data: livros = [] } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const autores = [...new Set(livros.map((l) => l.autor))];

  return (
    <div>
      <h1>Autores</h1>
      <ul>
        {autores.map((autor) => (
          <li key={autor}>{autor}</li>
        ))}
      </ul>
    </div>
  );
}
