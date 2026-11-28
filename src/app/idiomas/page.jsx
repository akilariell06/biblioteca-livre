import ListaDados from "@/components/ListaDados";

// Entidade Idioma (somente exibição)
export default function Idiomas() {
  return <ListaDados classe="Idioma" titulo="Idiomas" campos={["descricao"]} />;
}
