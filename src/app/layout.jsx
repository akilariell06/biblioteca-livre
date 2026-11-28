import Providers from "./providers";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Biblioteca Livre",
  description: "Livros gratuitos para ler online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <footer className="rodape">Biblioteca Livre: livros gratuitos para todos.</footer>
        </Providers>
      </body>
    </html>
  );
}
