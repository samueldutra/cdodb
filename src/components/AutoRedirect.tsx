"use client";

import { useEffect, useRef, useState } from "react";
import { AUTO_PLACEMENT, startCountdown, trackJoin, wantsAutoRedirect, withoutAutoParam } from "@/lib/join";

const SECONDS = 2;

/** Tira o redirect=1 do endereço, para voltar ou recarregar não redirecionar de novo. */
function dropAutoParam() {
  const { pathname, search, hash } = window.location;
  window.history.replaceState(null, "", `${pathname}${withoutAutoParam(search)}${hash}`);
}

/**
 * Entrada automática: só com /?redirect=1. Conta SECONDS, registra a
 * entrada no GA4 (sem Lead) e leva para /entrar. Tocar em um botão de entrada ou em "Cancelar" interrompe.
 * Lê a URL no navegador, para a home continuar estática.
 */
export function AutoRedirect() {
  /** null: desligado; 0: saindo da página. */
  const [remaining, setRemaining] = useState<number | null>(null);
  const cancelRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (!wantsAutoRedirect(window.location.search)) return;

    let fired = false;
    let target = "";

    const stop = startCountdown({
      seconds: SECONDS,
      onTick: setRemaining,
      onFire() {
        fired = true;
        target = trackJoin(window.location.search, AUTO_PLACEMENT);
        setRemaining(0);
      },
      onLeave() {
        dropAutoParam();
        setRemaining(null);
        window.location.assign(target);
      },
    });

    function cancel() {
      stop();
      dropAutoParam();
      setRemaining(null);
    }

    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      if (!target?.closest("a[data-placement]")) return;
      if (fired) {
        // A entrada já foi registrada e a página está indo embora: não registrar duas vezes.
        event.preventDefault();
        event.stopPropagation();
      } else {
        cancel();
      }
    }

    cancelRef.current = cancel;
    document.addEventListener("click", onClick, true);
    return () => {
      stop();
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (remaining === null) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-4 top-4 z-50 mx-auto flex min-h-14 max-w-md items-center justify-between gap-3 rounded-2xl border border-gold bg-paper px-4 py-2 font-semibold text-ink shadow-2xl"
    >
      <p>{remaining > 0 ? `Entrando no grupo em ${remaining}…` : "Abrindo o WhatsApp…"}</p>
      {remaining > 0 && (
        <button
          type="button"
          onClick={() => cancelRef.current()}
          className="shrink-0 rounded-lg px-3 py-2 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ink"
        >
          Cancelar
        </button>
      )}
    </div>
  );
}
