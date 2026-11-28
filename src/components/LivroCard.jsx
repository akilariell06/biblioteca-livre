"use client";
import Link from "next/link";
import { useApp } from "@/store/useApp";

export default function LivroCard({ livro }) {
  const favoritos = useApp((s) => s.favoritos);
  const toggleFavorito = useApp((s) => s.toggleFavorito);
  const ehFavorito = favoritos.includes(livro.id);

  return (
    <div className="card">
      {livro.capa && (
        <img
          src={livro.capa}
          alt={`Capa de ${livro.titulo}`}
          className="capa"
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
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
