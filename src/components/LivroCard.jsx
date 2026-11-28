"use client";
import Link from "next/link";
import { useApp } from "@/store/useApp";
import Capa from "./Capa";

export default function LivroCard({ livro }) {
  const favoritos = useApp((s) => s.favoritos);
  const toggleFavorito = useApp((s) => s.toggleFavorito);
  const ehFavorito = favoritos.includes(livro.id);

  return (
    <div className="card">
      <Capa livro={livro} />
      <h3>{livro.titulo}</h3>
      <p>{livro.autor}</p>
      <p>{livro.categoria}</p>
      <Link href={`/livros/${livro.id}`}>Ver detalhes</Link>
      <button onClick={() => toggleFavorito(livro.id)}>
        {ehFavorito ? "★ Favorito" : "☆ Favoritar"}
      </button>
    </div>
  );
}
