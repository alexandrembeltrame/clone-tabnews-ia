"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confetti() {
  const [size, setSize] = useState(null);

  // O tamanho da janela só existe no navegador, depois da hidratação.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  if (!size) return null;

  return (
    <ReactConfetti
      {...size}
      recycle={false}
      style={{ position: "fixed" }}
      onConfettiComplete={() => setSize(null)}
    />
  );
}
