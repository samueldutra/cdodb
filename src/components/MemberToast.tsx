"use client";

import { useEffect, useState } from "react";

const FIRST_DELAY_MS = 2500;
const VISIBLE_MS = 5000;
const INTERVAL_MS = 8000;

/**
 * Aviso que sobe do rodapé com um membro do grupo por vez. O texto não pode
 * sugerir entrada recente.
 */
export function MemberToast({ names }: { names: string[] }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    let timer: number;

    function show(next: number) {
      setIndex(next);
      setVisible(true);
      timer = window.setTimeout(() => {
        setVisible(false);
        timer = window.setTimeout(() => show((next + 1) % names.length), INTERVAL_MS - VISIBLE_MS);
      }, VISIBLE_MS);
    }

    timer = window.setTimeout(() => show(0), FIRST_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [dismissed, names.length]);

  const name = names[index];
  if (dismissed || !name) return null;

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-4 bottom-24 z-30 flex items-center gap-3 rounded-2xl border border-gold/40 bg-neutral-200/95 py-3 pr-2 pl-4 text-black shadow-2xl backdrop-blur transition duration-500 motion-reduce:transition-none sm:right-auto sm:bottom-5 sm:left-5 sm:w-96 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
      }`}
    >
      <span
        aria-hidden
        className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-2xl font-extrabold text-ink"
      >
        {name.charAt(0)}
        <span className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-neutral-200 bg-wa" />
      </span>
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <strong className="font-semibold">{name}</strong> Entrou no grupo <br />
        <span className="block text-xs text-black/70">Há 1 Minuto</span>
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Fechar aviso"
        className="flex size-9 shrink-0 items-center justify-center rounded-full text-xl leading-none text-black/70 hover:bg-black/10 hover:text-black focus-visible:outline-2 focus-visible:outline-black"
      >
        ×
      </button>
    </div>
  );
}
