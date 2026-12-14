import Link from "next/link";
import {
  businesses,
  categoryName,
  categories,
  normalize,
  searchAll,
} from "@/lib/demo-data";

export default async function BuscarPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const { q = "", cat = "" } = await searchParams;
  const byText = q ? searchAll(q) : [];
  const byCat = cat
    ? businesses.flatMap((b) =>
        b.products
          .filter((p) => p.categorySlug === cat)
          .map((product) => ({ business: b, product }))
      )
    : [];
  const results = cat ? byCat : byText;
  const title = cat
    ? `En ${categoryName(cat)}`
    : q
      ? `Resultados para «${q}»`
      : "Busca un producto";

  return (
    <>
      <h1>{title}</h1>
      <form className="searchbar" action="/buscar" method="get" style={{ margin: "0 0 20px" }}>
        <input name="q" defaultValue={q} placeholder="pollo, pan, huevos…" aria-label="Buscar producto" />
        <button className="btn" type="submit">
          Buscar
        </button>
      </form>

      {!q && !cat && (
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.slug} href={`/buscar?cat=${c.slug}`} className="card">
              <div className="emoji">{c.icon}</div>
              <strong>{c.name}</strong>
            </Link>
          ))}
        </div>
      )}

      {(q || cat) && results.length === 0 && (
        <div className="card">
          <p>
            Nadie ha publicado <strong>{normalize(q || categoryName(cat))}</strong>{" "}
            todavía en La Sierpe.
          </p>
          <p className="muted">
            Prueba con «pollo» o avísanos: es justo lo que esta web quiere
            resolver (Fase 2: aviso cuando un negocio lo publique).
          </p>
        </div>
      )}

      <div className="grid">
        {results.map(({ business, product }, i) => (
          <div key={`${business.slug}-${product?.id ?? i}`} className="card">
            <div className="emoji">{product?.emoji ?? business.emoji}</div>
            {product ? (
              <>
                <h3 style={{ margin: "8px 0 4px" }}>{product.name}</h3>
                <p className="muted" style={{ margin: 0 }}>
                  {product.description}
                </p>
                <p className={product.isAvailable ? "badge-ok" : "badge-off"}>
                  {product.isAvailable ? "● Disponible hoy" : "● Agotado hoy"}
                </p>
              </>
            ) : null}
            <p style={{ margin: "4px 0" }}>
              <Link href={`/negocio/${business.slug}`}>
                <strong>{business.name}</strong>
              </Link>
            </p>
            <p className="muted" style={{ margin: 0 }}>
              📍 {business.address} · 🕐 {business.openingHours}
            </p>
            <p style={{ marginTop: 10 }}>
              <a
                className="btn"
                href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>{" "}
              <Link className="btn secondary" href={`/negocio/${business.slug}`}>
                Ver ficha
              </Link>
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
