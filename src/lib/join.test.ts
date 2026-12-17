import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startCountdown, trackJoin, wantsAutoRedirect, withoutAutoParam } from "./join";

describe("wantsAutoRedirect", () => {
  it("liga somente com redirect=1", () => {
    expect(wantsAutoRedirect("?redirect=1")).toBe(true);
    expect(wantsAutoRedirect("?utm_source=ig&redirect=1")).toBe(true);
    expect(wantsAutoRedirect("")).toBe(false);
    expect(wantsAutoRedirect("?redirect=0")).toBe(false);
    expect(wantsAutoRedirect("?redirect=https://exemplo.com")).toBe(false);
  });
});

describe("withoutAutoParam", () => {
  it("remove só o parâmetro automático", () => {
    expect(withoutAutoParam("?redirect=1")).toBe("");
    expect(withoutAutoParam("?redirect=1&fbclid=abc")).toBe("?fbclid=abc");
  });
});

describe("trackJoin", () => {
  const fbq = vi.fn();
  const gtag = vi.fn();
  beforeEach(() => vi.stubGlobal("window", { fbq, gtag }));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("dispara o Lead com o mesmo ID enviado ao /entrar", () => {
    const url = new URL(trackJoin("?utm_source=ig", "hero"), "https://exemplo.test");
    const eventId = url.searchParams.get("eid");

    expect(url.pathname).toBe("/entrar");
    expect(url.searchParams.get("pos")).toBe("hero");
    expect(url.searchParams.get("utm_source")).toBe("ig");
    expect(fbq).toHaveBeenCalledExactlyOnceWith(
      "track",
      "Lead",
      { content_name: "grupo_whatsapp", content_category: "hero" },
      { eventID: eventId },
    );
    expect(gtag).toHaveBeenCalledExactlyOnceWith("event", "entrar_grupo", {
      placement: "hero",
      event_id: eventId,
    });
  });

  it("na entrada automática não dispara o Lead, só o GA4", () => {
    const url = new URL(trackJoin("?redirect=1&utm_source=ig", "auto"), "https://exemplo.test");

    expect(url.searchParams.get("pos")).toBe("auto");
    expect(url.searchParams.has("redirect")).toBe(false);
    expect(fbq).not.toHaveBeenCalled();
    expect(gtag).toHaveBeenCalledOnce();
  });
});

describe("startCountdown", () => {
  const handlers = () => ({ onTick: vi.fn(), onFire: vi.fn(), onLeave: vi.fn() });
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("conta 2 segundos, registra e sai meio segundo depois", () => {
    const h = handlers();
    startCountdown({ seconds: 2, ...h });

    vi.advanceTimersByTime(1999);
    expect(h.onTick.mock.calls).toEqual([[2], [1]]);
    expect(h.onFire).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(h.onFire).toHaveBeenCalledOnce();
    expect(h.onLeave).not.toHaveBeenCalled();

    vi.advanceTimersByTime(500);
    expect(h.onLeave).toHaveBeenCalledOnce();
  });

  it("cancelado, não registra nem sai", () => {
    const h = handlers();
    const cancel = startCountdown({ seconds: 2, ...h });

    vi.advanceTimersByTime(1500);
    cancel();
    vi.advanceTimersByTime(5000);

    expect(h.onFire).not.toHaveBeenCalled();
    expect(h.onLeave).not.toHaveBeenCalled();
  });
});
