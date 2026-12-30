"use client";

import { useState, useSyncExternalStore } from "react";
import ReactConfetti from "react-confetti";

const subscribe = () => () => {};
const allowsMotion = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Confetti() {
  const [isComplete, setIsComplete] = useState(false);

  // No servidor e na hidratação não há janela, então nada é renderizado.
  const canAnimate = useSyncExternalStore(subscribe, allowsMotion, () => false);

  if (!canAnimate || isComplete) return null;

  return (
    <ReactConfetti
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      style={{ position: "fixed" }}
      onConfettiComplete={() => setIsComplete(true)}
    />
  );
}
