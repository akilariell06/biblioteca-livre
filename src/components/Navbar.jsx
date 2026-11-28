"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Parse from "@/lib/parse";
import { useApp } from "@/store/useApp";

export default function Navbar() {
  const router = useRouter();
  const user = useApp((s) => s.user);
  const setUser = useApp((s) => s.setUser);

  async function sair() {
    await Parse.User.logOut();
    setUser(null);
    router.push("/");
  }

  return (
    <header className="topo">
      <Link href="/">Biblioteca Livre</Link>
      <Link href="/livros">Livros</Link>
      <Link href="/categorias">Categorias</Link>
      <Link href="/autores">Autores</Link>
      <Link href="/idiomas">Idiomas</Link>
      <Link href="/epocas">Épocas</Link>
      <Link href="/colecoes">Coleções</Link>
      <Link href="/favoritos">Favoritos</Link>
      {user ? (
        <button onClick={sair}>Sair</button>
      ) : (
        <Link href="/login">Entrar</Link>
      )}
    </header>
  );
}
