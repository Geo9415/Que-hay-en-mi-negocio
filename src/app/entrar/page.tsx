import Link from "next/link";

export default function EntrarPage() {
  return (
    <>
      <h1>¿Cómo quieres entrar?</h1>
      <p className="muted">
        Sin cuenta también puedes buscar. La cuenta sirve para guardar
        favoritos (cliente) o para publicar tu mercancía (negocio).
      </p>

      <div className="grid" style={{ marginTop: 24 }}>
        <section className="card">
          <div className="emoji">🧑‍🤝‍🧑</div>
          <h2>Soy cliente</h2>
          <p className="muted">Busca qué hay hoy cerca de ti, sin complicaciones.</p>
          <p>
            <Link href="/buscar" className="btn">
              Entrar como invitado
            </Link>
          </p>
          <form>
            <h3>Crear cuenta gratis (opcional)</h3>
            <label className="field">
              Nombre
              <input name="name" autoComplete="name" placeholder="Tu nombre" />
            </label>
            <label className="field">
              Correo electrónico
              <input name="email" type="email" autoComplete="email" placeholder="tu@correo.com" />
            </label>
            <label className="field">
              Contraseña
              <input name="password" type="password" autoComplete="new-password" />
            </label>
            <button className="btn secondary" type="submit">
              Crear cuenta de cliente
            </button>
          </form>
          <p className="muted">Fase 2: este formulario creará la cuenta real (rol CLIENTE).</p>
        </section>

        <section className="card">
          <div className="emoji">🏪</div>
          <h2>Soy un negocio</h2>
          <p className="muted">
            Publica tu mercancía para que los clientes te encuentren cuando
            buscan, por ejemplo, pollo.
          </p>
          <p>
            <Link href="/registro/negocio" className="btn">
              Crear mi negocio
            </Link>{" "}
            <Link href="/panel" className="btn ghost">
              Ya tengo cuenta: ir a mi panel
            </Link>
          </p>
          <p className="muted">
            Al crear tu negocio verás un asistente de 3 pasos y luego tu panel
            de administración.
          </p>
        </section>
      </div>
    </>
  );
}
