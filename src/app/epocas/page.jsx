import ListaDados from "@/components/ListaDados";

// Entidade Epoca (somente exibição)
export default function Epocas() {
  return <ListaDados classe="Epoca" titulo="Épocas" campos={["periodo", "descricao"]} />;
}
