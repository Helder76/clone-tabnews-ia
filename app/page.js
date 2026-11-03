"use client";

import { useState } from "react";

export default function Home() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <>
      <h1>Adivinha quem é o maior amigo do seu pai?</h1>
      <button onClick={() => setMostrar(true)}>Mostrar a resposta</button>
      {mostrar && (
        <img id="resposta" src="/amigão.jpeg" alt="O maior amigo do seu pai" />
      )}
    </>
  );
}
