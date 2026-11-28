"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { buscar } from "@/lib/api";
import Capa from "@/components/Capa";

export default function DetalheLivro() {
  const { id } = useParams();
  const { data: livro } = useQuery({
    queryKey: ["livro", id],
    queryFn: () => buscar("Livro", id),
  });

  if (!livro) return <p>Carregando...</p>;

  return (
    <div>
      <Capa livro={livro} />
      <h1>{livro.titulo}</h1>
      <p>Autor: {livro.autor}</p>
      <p>Categoria: {livro.categoria}</p>
      <p>{livro.descricao}</p>
      <a href={livro.link} target="_blank" className="botao">Ler gratuitamente</a>
    </div>
  );
}
