import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qué hay en mi negocio — La Sierpe",
  description:
    "Busca pollo y otros productos en los negocios de La Sierpe: qué tienen hoy, dónde están y cómo contactarlos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="wrap">
          <header className="topbar">
            <Link href="/" className="logo">
              🛒 Qué hay en <span>mi negocio</span>
            </Link>
            <nav style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Link href="/buscar">Buscar productos</Link>
              <Link href="/entrar" className="btn secondary">
                Entrar / Registrarme
              </Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer>
            Hecho para los negocios locales de La Sierpe · ¿Tienes un negocio?
            Publica tu mercancía gratis.
          </footer>
        </div>
      </body>
    </html>
  );
}
