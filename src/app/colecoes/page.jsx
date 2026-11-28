import ListaDados from "@/components/ListaDados";

// Entidade Colecao (somente exibição)
export default function Colecoes() {
  return <ListaDados classe="Colecao" titulo="Coleções" campos={["descricao"]} />;
}
