import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Biblioteca Livre</h1>
      <p>Encontre livros gratuitos para ler online.</p>
      <Link href="/livros" className="botao">Ver livros</Link>
    </div>
  );
}
