"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Parse from "@/lib/parse";
import { useApp } from "@/store/useApp";

export default function Login() {
  const router = useRouter();
  const setUser = useApp((s) => s.setUser);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function entrar(e) {
    e.preventDefault();
    try {
      const user = await Parse.User.logIn(email, senha);
      setUser({ id: user.id, email: user.get("email") });
      router.push("/livros");
    } catch (error) {
      setErro("E-mail ou senha incorretos.");
    }
  }

  return (
    <form onSubmit={entrar}>
      <h1>Entrar</h1>
      <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required />
      {erro && <p className="erro">{erro}</p>}
      <button>Entrar</button>
      <Link href="/esqueci-senha">Esqueci minha senha</Link>
      <Link href="/cadastro">Criar conta</Link>
    </form>
  );
}
