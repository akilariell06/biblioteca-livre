"use client";
import { useState } from "react";
import Parse from "@/lib/parse";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function enviar(e) {
    e.preventDefault();
    try {
      await Parse.User.requestPasswordReset(email);
      setMensagem("Enviamos um e-mail para redefinir sua senha.");
    } catch (error) {
      setMensagem("Erro: " + error.message);
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>Esqueci minha senha</h1>
      <input type="email" placeholder="Seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button>Enviar</button>
      {mensagem && <p>{mensagem}</p>}
    </form>
  );
}
