"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import LivroCard from "@/components/LivroCard";

export default function Home() {
  const { data: livros = [] } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  // Os 6 livros mais recentes ficam em destaque
  const destaques = livros.slice(0, 6);

  return (
    <div>
      <section className="hero">
        <h1>Biblioteca Livre</h1>
        <p>Livros gratuitos e de domínio público para ler online, sem pagar nada.</p>
        <Link href="/livros" className="botao">Ver todos os livros</Link>
      </section>

      <h2>Livros em destaque</h2>
      <div className="lista">
        {destaques.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </div>
  );
}
