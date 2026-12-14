import Link from "next/link";
import { businesses, categories } from "@/lib/demo-data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>¿Qué hay hoy en los negocios de aquí?</h1>
        <p>
          Busca un producto — por ejemplo <strong>pollo</strong> — y mira qué
          negocios de La Sierpe lo tienen ahora mismo, con su dirección y
          WhatsApp.
        </p>
        <form className="searchbar" action="/buscar" method="get">
          <input
            name="q"
            placeholder="Escribe: pollo, pan, huevos, tomate…"
            aria-label="Buscar producto"
          />
          <button className="btn" type="submit">
            Buscar
          </button>
        </form>
        <p style={{ marginTop: 14 }}>
          <Link href="/entrar" className="btn ghost">
            Soy un negocio: publicar mi mercancía
          </Link>
        </p>
      </section>

      <section>
        <h2>Categorías</h2>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.slug} href={`/buscar?cat=${c.slug}`} className="card">
              <div className="emoji">{c.icon}</div>
              <strong>{c.name}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2>Negocios cerca de ti</h2>
        <div className="grid">
          {businesses.map((b) => (
            <Link key={b.slug} href={`/negocio/${b.slug}`} className="card">
              <div className="emoji">{b.emoji}</div>
              <h3 style={{ margin: "8px 0 4px" }}>{b.name}</h3>
              <p className="muted" style={{ margin: 0 }}>
                {b.address}
              </p>
              <p style={{ margin: "8px 0 0" }}>
                {b.products
                  .filter((p) => p.isAvailable)
                  .slice(0, 3)
                  .map((p) => (
                    <span key={p.id} className="chip">
                      {p.name}
                    </span>
                  ))}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
