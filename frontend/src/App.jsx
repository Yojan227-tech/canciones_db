import { useState } from "react";

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");

  async function guardar(e) {
    e.preventDefault();
    await fetch("http://127.0.0.1:5000/canciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, artista }),
    });
    setTitulo("");
    setArtista("");
    alert("Guardada");
  }

  return (
    <form onSubmit={guardar}>
      <input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <input placeholder="Artista" value={artista} onChange={(e) => setArtista(e.target.value)} />
      <button type="submit">Guardar</button>
    </form>
  );
}