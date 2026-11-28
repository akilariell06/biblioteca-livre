// Envia os dados da pasta "dados" para o Back4App.
// Uso: defina B4A_MASTER_KEY no terminal e rode "npm run seed".
import fs from "fs";
import Parse from "parse/node.js";

try { process.loadEnvFile(".env.local"); } catch {}

const appId = process.env.NEXT_PUBLIC_B4A_APP_ID;
const jsKey = process.env.NEXT_PUBLIC_B4A_JS_KEY;
const masterKey = process.env.B4A_MASTER_KEY;

if (!appId || !jsKey || !masterKey) {
  console.log("Faltam as chaves. Confira o .env.local e a B4A_MASTER_KEY.");
  process.exit(1);
}

Parse.initialize(appId, jsKey, masterKey);
Parse.serverURL = "https://parseapi.back4app.com";

// classe do Back4App : arquivo da pasta dados
const arquivos = {
  Categoria: "categorias",
  Livro: "livros",
  Autor: "autores",
  Idioma: "idiomas",
  Epoca: "epocas",
  Colecao: "colecoes",
};

for (const [classe, arquivo] of Object.entries(arquivos)) {
  const itens = JSON.parse(fs.readFileSync(`dados/${arquivo}.json`, "utf8")).results;
  const total = await new Parse.Query(classe).count({ useMasterKey: true });
  if (total > 0) {
    console.log(`${classe}: já tem ${total} registros, pulando.`);
    continue;
  }
  const objetos = itens.map((item) => new Parse.Object(classe).set(item));
  await Parse.Object.saveAll(objetos, { useMasterKey: true });
  console.log(`${classe}: ${objetos.length} registros enviados.`);
}
console.log("Pronto!");
