import Link from "next/link";
import { businesses } from "@/lib/demo-data";

// Fase 1: panel como interfaz con datos demo del primer negocio.
// Fase 2/3: sesión real → solo los productos del dueño (rol NEGOCIO).
const myBusiness = businesses[0];

export default function PanelPage() {
  return (
    <>
      <h1>Panel de mi negocio</h1>
      <p className="muted">
        Estás viendo {myBusiness.name} (demo). Aquí administrarás tu mercancía.
      </p>

      <div className="grid" style={{ marginBottom: 20 }}>
        <div className="card">
          <strong>Productos publicados</strong>
          <p style={{ fontSize: "2rem", margin: "6px 0" }}>{myBusiness.products.length}</p>
          <p className="muted">Visibles en el buscador al instante.</p>
        </div>
        <div className="card">
          <strong>Disponibles hoy</strong>
          <p style={{ fontSize: "2rem", margin: "6px 0" }}>
            {myBusiness.products.filter((p) => p.isAvailable).length}
          </p>
          <p className="muted">Marca «agotado» cuando se acaben.</p>
        </div>
        <div className="card">
          <strong>Buscadas esta semana</strong>
          <p style={{ fontSize: "2rem", margin: "6px 0" }}>—</p>
          <p className="muted">Estadísticas en Fase 6.</p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Mi mercancía</h2>
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Estado</th>
              <th>Precio</th>
              <th>Acciones (Fase 3)</th>
            </tr>
          </thead>
          <tbody>
            {myBusiness.products.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.emoji} {p.name}
                </td>
                <td className={p.isAvailable ? "badge-ok" : "badge-off"}>
                  {p.isAvailable ? "Disponible" : "Agotado"}
                </td>
                <td>{p.price ? `${p.price} CUP` : "A consultar"}</td>
                <td className="muted">Editar · Agotar · Foto</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ marginTop: 16 }}>
          <Link href={`/negocio/${myBusiness.slug}`} className="btn secondary">
            Ver mi ficha pública
          </Link>{" "}
          <button className="btn" type="button">
            + Añadir producto (Fase 3)
          </button>
        </p>
      </div>
    </>
  );
}
