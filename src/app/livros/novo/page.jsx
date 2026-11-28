"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listar, salvar } from "@/lib/api";

export default function NovoLivro() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [link, setLink] = useState("");

  const { data: categorias = [] } = useQuery({
    queryKey: ["categorias"],
    queryFn: () => listar("Categoria"),
  });

  const criar = useMutation({
    mutationFn: () => salvar("Livro", { titulo, autor, categoria, link }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livros"] });
      router.push("/livros");
    },
  });

  function enviar(e) {
    e.preventDefault();
    criar.mutate();
  }

  return (
    <form onSubmit={enviar}>
      <h1>Novo livro</h1>
      <input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
      <input placeholder="Autor" value={autor} onChange={(e) => setAutor(e.target.value)} required />
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)} required>
        <option value="">Escolha a categoria</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.nome}>{c.nome}</option>
        ))}
      </select>
      <input placeholder="Link para ler" value={link} onChange={(e) => setLink(e.target.value)} required />
      <button>Salvar</button>
    </form>
  );
}
