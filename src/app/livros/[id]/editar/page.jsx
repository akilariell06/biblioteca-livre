"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { buscar, listar, salvar } from "@/lib/api";

export default function EditarLivro() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [link, setLink] = useState("");
  const [capa, setCapa] = useState("");
  const [descricao, setDescricao] = useState("");

  const { data: livro } = useQuery({
    queryKey: ["livro", id],
    queryFn: () => buscar("Livro", id),
  });
  const { data: categorias = [] } = useQuery({
    queryKey: ["categorias"],
    queryFn: () => listar("Categoria"),
  });

  // Quando o livro carregar, preenche o formulário
  useEffect(() => {
    if (livro) {
      setTitulo(livro.titulo);
      setAutor(livro.autor);
      setCategoria(livro.categoria);
      setLink(livro.link);
      setCapa(livro.capa || "");
      setDescricao(livro.descricao || "");
    }
  }, [livro]);

  const atualizar = useMutation({
    mutationFn: () => salvar("Livro", { id, titulo, autor, categoria, link, capa, descricao }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livros"] });
      router.push("/livros");
    },
  });

  function enviar(e) {
    e.preventDefault();
    atualizar.mutate();
  }

  return (
    <form onSubmit={enviar}>
      <h1>Editar livro</h1>
      <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
      <input value={autor} onChange={(e) => setAutor(e.target.value)} required />
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)} required>
        <option value="">Escolha a categoria</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.nome}>{c.nome}</option>
        ))}
      </select>
      <input value={link} onChange={(e) => setLink(e.target.value)} required />
      <input placeholder="URL da foto da capa" value={capa} onChange={(e) => setCapa(e.target.value)} />
      <textarea placeholder="Descrição" rows={4} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
      <button>Salvar</button>
    </form>
  );
}
