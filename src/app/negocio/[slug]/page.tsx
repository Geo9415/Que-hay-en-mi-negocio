import Link from "next/link";
import { notFound } from "next/navigation";
import { businessBySlug, categoryName } from "@/lib/demo-data";

export default async function NegocioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = businessBySlug(slug);
  if (!business) notFound();

  const mapQuery = encodeURIComponent(`${business.name} ${business.address}`);

  return (
    <>
      <p>
        <Link href="/buscar">← Volver al buscador</Link>
      </p>
      <div className="card">
        <div className="emoji" style={{ fontSize: "3rem" }}>
          {business.emoji}
        </div>
        <h1 style={{ margin: "8px 0 4px" }}>{business.name}</h1>
        <p className="muted">{business.description}</p>
        <p>
          {business.categorySlugs.map((s) => (
            <span key={s} className="chip">{categoryName(s)}</span>
          ))}
        </p>
        <p>📍 {business.address}</p>
        <p>🕐 {business.openingHours}</p>
        <p>
          <a
            className="btn"
            href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noreferrer"
          >
            Escribir por WhatsApp
          </a>{" "}
          <span className="muted">{business.whatsapp}</span>
        </p>
      </div>

      <h2>Qué tiene hoy</h2>
      <div className="grid">
        {business.products.map((p) => (
          <div key={p.id} className="card">
            <div className="emoji">{p.emoji}</div>
            <h3 style={{ margin: "8px 0 4px" }}>{p.name}</h3>
            {p.description && <p className="muted">{p.description}</p>}
            <p className="muted">
              {p.price ? `${p.price} CUP / ${p.unit ?? "unidad"}` : "Precio a consultar"}
            </p>
            <p className={p.isAvailable ? "badge-ok" : "badge-off"}>
              {p.isAvailable ? "● Disponible hoy" : "● Agotado hoy"}
            </p>
          </div>
        ))}
      </div>

      <h2>Dónde está</h2>
      <p className="muted">
        Mapa de OpenStreetMap (sin clave). En Fase 4 se sustituye por las
        coordenadas guardadas del negocio.
      </p>
      <iframe
        title={`Mapa de ${business.name}`}
        width="100%"
        height="320"
        style={{ border: "1px solid var(--border)", borderRadius: 16 }}
        loading="lazy"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=-79.95%2C21.95%2C-79.85%2C22.05&layer=mapnik&q=${mapQuery}`}
      />
    </>
  );
}
