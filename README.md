# Biblioteca Livre

Biblioteca colaborativa de livros gratuitos (domínio público e licenças abertas).

**Integrantes:** Nome 1, Nome 2, Nome 3

## Stack
Next.js 14 (App Router) · CSS · Back4App (Parse) · TanStack Query · Zustand

## Funcionalidades
- Login, logout, cadastro e "esqueci minha senha" (Parse User)
- CRUD completo de **Livro** e **Categoria**
- Exibição de **Autores** e **Favoritos** (favoritos no estado global)
- Estado global (Zustand): usuário logado e favoritos

## Back4App
Crie as classes `Livro` (titulo, autor, categoria, link: todos String) e `Categoria` (nome: String). Em *Class Level Permissions*, libere leitura pública e escrita para usuários autenticados.
Ative o envio de e-mail em *App Settings > Verification emails* para a recuperação de senha.

## Rodando
```
cp .env.example .env.local   # preencha com as chaves do Back4App
npm install
npm run dev
```
