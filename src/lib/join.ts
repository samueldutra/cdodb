import { trackEvent } from "./analytics";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Parâmetro da home que liga a entrada automática: /?redirect=1 */
const AUTO_PARAM = "redirect";

export function wantsAutoRedirect(search: string) {
  return new URLSearchParams(search).get(AUTO_PARAM) === "1";
}

/** A query sem o parâmetro automático, preservando UTMs, fbclid etc. */
export function withoutAutoParam(search: string) {
  const params = new URLSearchParams(search);
  params.delete(AUTO_PARAM);
  const query = params.toString();
  return query ? `?${query}` : "";
}

/** Posição da entrada automática, em que ninguém tocou em um botão. */
export const AUTO_PLACEMENT = "auto";

/**
 * Registra a entrada no grupo (GA4 e evento Lead no Pixel) e devolve o endereço
 * de /entrar com a posição, o ID do evento e os parâmetros da URL atual.
 * A entrada automática não envia Lead: os anúncios otimizam por ele, e contar
 * todo visitante ensina a Meta a buscar quem não entra no grupo.
 */
export function trackJoin(search: string, placement: string) {
  const eventId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : String(Date.now());

  const params = new URLSearchParams(withoutAutoParam(search));
  params.set("pos", placement);
  params.set("eid", eventId);

  // Evento do Google Analytics (GA4).
  trackEvent("entrar_grupo", { placement, event_id: eventId });

  if (placement !== AUTO_PLACEMENT) {
    window.fbq?.(
      "track",
      "Lead",
      { content_name: "grupo_whatsapp", content_category: placement },
      { eventID: eventId },
    );
  }

  return `/entrar?${params.toString()}`;
}

/** Tempo entre o disparo dos eventos e a saída da página, para o envio sair. */
export const LEAVE_DELAY_MS = 500;

type Countdown = {
  seconds: number;
  /** Segundos restantes; chamado a cada segundo. */
  onTick: (remaining: number) => void;
  /** Fim da contagem: hora de registrar o evento. */
  onFire: () => void;
  /** LEAVE_DELAY_MS depois: hora de sair da página. */
  onLeave: () => void;
};

/** Contagem regressiva da entrada automática. Devolve a função que cancela. */
export function startCountdown({ seconds, onTick, onFire, onLeave }: Countdown) {
  let timer: ReturnType<typeof setTimeout>;

  function step(remaining: number) {
    if (remaining > 0) {
      onTick(remaining);
      timer = setTimeout(() => step(remaining - 1), 1000);
      return;
    }
    onFire();
    timer = setTimeout(onLeave, LEAVE_DELAY_MS);
  }

  timer = setTimeout(() => step(seconds), 0);
  return () => clearTimeout(timer);
}
