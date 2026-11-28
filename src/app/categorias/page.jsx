"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { excluir, listar, salvar } from "@/lib/api";
import { useApp } from "@/store/useApp";

export default function Categorias() {
  const user = useApp((s) => s.user);
  const queryClient = useQueryClient();
  const [nome, setNome] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const { data: categorias = [] } = useQuery({
    queryKey: ["categorias"],
    queryFn: () => listar("Categoria"),
  });

  const atualizarLista = () => queryClient.invalidateQueries({ queryKey: ["categorias"] });

  const gravar = useMutation({
    mutationFn: () => salvar("Categoria", { id: editandoId, nome }),
    onSuccess: () => {
      setNome("");
      setEditandoId(null);
      atualizarLista();
    },
  });

  const apagar = useMutation({
    mutationFn: (id) => excluir("Categoria", id),
    onSuccess: atualizarLista,
  });

  function enviar(e) {
    e.preventDefault();
    gravar.mutate();
  }

  return (
    <div>
      <h1>Categorias</h1>
      {user ? (
        <form onSubmit={enviar}>
          <input placeholder="Nome da categoria" value={nome} onChange={(e) => setNome(e.target.value)} required />
          <button>{editandoId ? "Salvar alteração" : "Adicionar"}</button>
        </form>
      ) : (
        <p>Faça login para criar categorias.</p>
      )}
      <ul>
        {categorias.map((c) => (
          <li key={c.id}>
            {c.nome}{" "}
            {user && (
              <>
                <button onClick={() => { setEditandoId(c.id); setNome(c.nome); }}>Editar</button>{" "}
                <button onClick={() => apagar.mutate(c.id)}>Excluir</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
