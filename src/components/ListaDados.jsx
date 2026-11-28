"use client";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";

// Mostra todos os registros de uma classe do Back4App (só exibição)
export default function ListaDados({ classe, titulo, campos }) {
  const { data = [], isLoading } = useQuery({
    queryKey: [classe],
    queryFn: () => listar(classe),
  });

  return (
    <div>
      <h1>{titulo}</h1>
      {isLoading && <p>Carregando...</p>}
      <div className="lista">
        {data.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.nome}</h3>
            {campos.map((campo) => (
              <p key={campo}>{item[campo]}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
