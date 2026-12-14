"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/demo-data";

const STEP_TITLES = ["1. Tu negocio", "2. Ubicación y contacto", "3. Qué vendes"];

export default function WizardNegocio() {
  const [step, setStep] = useState(1);

  return (
    <>
      <h1>Crear mi negocio</h1>
      <p className="muted">
        Asistente de registro (Fase 1: interfaz). En Fase 2/3 guardará en
        Postgres y te llevará a tu panel.
      </p>

      <div className="steps">
        {STEP_TITLES.map((title, i) => (
          <span key={title} className={`step-dot ${step === i + 1 ? "active" : ""}`}>
            {title}
          </span>
        ))}
      </div>

      <form className="card" onSubmit={(e) => e.preventDefault()}>
        {step === 1 && (
          <>
            <label className="field">
              Nombre del negocio *
              <input name="businessName" placeholder="Ej. Pollo Fresco La Sierpe" required />
            </label>
            <label className="field">
              Correo del dueño *
              <input name="email" type="email" placeholder="tu@correo.com" required />
            </label>
            <label className="field">
              Contraseña *
              <input name="password" type="password" autoComplete="new-password" required />
            </label>
            <label className="field">
              Descripción corta
              <textarea name="description" rows={3} placeholder="Qué vendes y por qué venir a ti…" />
            </label>
          </>
        )}

        {step === 2 && (
          <>
            <label className="field">
              Dirección *
              <input name="address" placeholder="Calle y número / referencia" required />
            </label>
            <label className="field">
              Municipio / zona
              <input name="city" defaultValue="La Sierpe" />
            </label>
            <label className="field">
              WhatsApp *
              <input name="whatsapp" placeholder="+53 5…" required />
            </label>
            <label className="field">
              Teléfono (opcional)
              <input name="phone" />
            </label>
            <label className="field">
              Horario
              <input name="openingHours" placeholder="Lun–Sáb 8:00–18:00" />
            </label>
          </>
        )}

        {step === 3 && (
          <>
            <p className="muted">Elige tus categorías y añade tus primeros productos.</p>
            <div className="cat-grid" style={{ marginBottom: 16 }}>
              {categories.map((c) => (
                <label key={c.slug} className="card" style={{ cursor: "pointer" }}>
                  <input type="checkbox" name="categories" value={c.slug} /> {c.icon}{" "}
                  <strong>{c.name}</strong>
                </label>
              ))}
            </div>
            <label className="field">
              Primer producto (ej. Pollo entero)
              <input name="firstProduct" placeholder="Nombre del producto" />
            </label>
            <label className="field">
              Foto del producto o del negocio (URL por ahora; subida en Fase 3)
              <input name="imageUrl" placeholder="https://…" />
            </label>
          </>
        )}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {step > 1 && (
            <button className="btn ghost" type="button" onClick={() => setStep(step - 1)}>
              ← Atrás
            </button>
          )}
          {step < 3 ? (
            <button className="btn" type="button" onClick={() => setStep(step + 1)}>
              Continuar →
            </button>
          ) : (
            <Link href="/panel" className="btn">
              Terminar y ver mi panel
            </Link>
          )}
        </div>
      </form>
    </>
  );
}
