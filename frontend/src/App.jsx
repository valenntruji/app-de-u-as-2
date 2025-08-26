import React, { useState } from "react";

function App() {
  const [loading, setLoading] = useState(false);

  const reservarTurno = async () => {
    setLoading(true);
    const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/create_preference`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Turno de uñas", price: 1500 })
    });
    const data = await response.json();
    setLoading(false);
    if (data.id) {
      window.location.href = `https://www.mercadopago.com.ar/checkout/v1/redirect?preference-id=${data.id}`;
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Reserva tu turno 💅</h1>
      <button onClick={reservarTurno} disabled={loading}>
        {loading ? "Cargando..." : "Reservar y Pagar"}
      </button>
    </div>
  );
}

export default App;
