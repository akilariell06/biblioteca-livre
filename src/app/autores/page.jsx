import ListaDados from "@/components/ListaDados";

// Entidade Autor (somente exibição)
export default function Autores() {
  return <ListaDados classe="Autor" titulo="Autores" campos={["nacionalidade", "nascimento", "bio"]} />;
}
