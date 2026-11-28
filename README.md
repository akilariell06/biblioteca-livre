# Biblioteca Livre

Biblioteca colaborativa de livros gratuitos (domínio público e licenças abertas).

**Integrantes e responsabilidades:**

| Integrante | O que implementou |
|---|---|
| Nome 1 | CRUD de Livro (telas de livros, novo, editar e detalhe) |
| Nome 2 | CRUD de Categoria, login, logout e esqueci minha senha |
| Nome 3 | Exibição de Autores e Idiomas, estado global |
| Nome 4 | Exibição de Épocas e Coleções, favoritos |

## Stack
Next.js 14 (App Router) · CSS · Back4App (Parse) · TanStack Query · Zustand

## Funcionalidades
- Login, logout, cadastro e "esqueci minha senha" (Parse User)
- CRUD completo de **Livro** e **Categoria**
- Exibição de **Autor**, **Idioma**, **Epoca** e **Colecao**, além dos Favoritos (estado global)
- Estado global (Zustand): usuário logado e favoritos

## Back4App
Crie as classes `Livro` (titulo, autor, categoria, link, capa, descricao: todos String) `Categoria` (nome), `Autor` (nome, nacionalidade, nascimento, bio), `Idioma` (nome, descricao), `Epoca` (nome, periodo, descricao) e `Colecao` (nome, descricao), todos String. Em *Class Level Permissions*, libere leitura pública e escrita para usuários autenticados.
Ative o envio de e-mail em *App Settings > Verification emails* para a recuperação de senha.

## Rodando
```
cp .env.example .env.local   # preencha com as chaves do Back4App
npm install
npm run dev
```

## Dados iniciais
A pasta `dados/` tem `categorias.json` e `livros.json` (100 livros de domínio público do Projeto Gutenberg). No Back4App, abra a classe, clique nos três pontinhos e use *Import > Class Data*.
