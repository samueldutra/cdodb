import { get } from "@vercel/edge-config";
import { connection, NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";

vi.mock("@vercel/edge-config", () => ({ get: vi.fn() }));
// connection() só existe dentro de uma requisição do Next.
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: vi.fn(),
}));

const envUrl = "https://chat.whatsapp.com/env";
const edgeUrl = "https://chat.whatsapp.com/edge";
const fallback = "https://site.test/?grupo=indisponivel#grupo-indisponivel";

async function visit() {
  const response = await GET(new NextRequest("https://site.test/entrar?pos=hero"));
  expect(response.status).toBe(302);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  return response.headers.get("location");
}

beforeEach(() => {
  vi.stubEnv("EDGE_CONFIG", "");
  vi.stubEnv("WHATSAPP_GROUP_URL", envUrl);
  vi.mocked(get).mockReset();
  vi.mocked(connection).mockClear();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("GET /entrar", () => {
  it("redireciona para o link da variável de ambiente", async () => {
    expect(await visit()).toBe(envUrl);
    expect(get).not.toHaveBeenCalled();
  });

  it("prioriza o Edge Config", async () => {
    vi.stubEnv("EDGE_CONFIG", "configurado");
    vi.mocked(get).mockResolvedValue(edgeUrl);
    expect(await visit()).toBe(edgeUrl);
  });

  it("usa a variável de ambiente se o Edge Config falhar", async () => {
    vi.stubEnv("EDGE_CONFIG", "configurado");
    vi.mocked(get).mockRejectedValue(new Error("indisponível"));
    expect(await visit()).toBe(envUrl);
  });

  it("roda a cada acesso, sem congelar o link no build", async () => {
    await visit();
    expect(connection).toHaveBeenCalled();
  });

  it("usa a variável de ambiente se o Edge Config não tiver a chave", async () => {
    vi.stubEnv("EDGE_CONFIG", "configurado");
    vi.mocked(get).mockResolvedValue(undefined);
    expect(await visit()).toBe(envUrl);
  });

  const invalid = [
    "https://exemplo.test/phishing",
    "http://chat.whatsapp.com/sem-tls",
    "https://chat.whatsapp.com.exemplo.test/x",
    "",
  ];

  it.each(invalid)("não vira redirecionador aberto pela variável: %j", async (url) => {
    vi.stubEnv("WHATSAPP_GROUP_URL", url);
    expect(await visit()).toBe(fallback);
  });

  it.each(invalid)("não vira redirecionador aberto pelo Edge Config: %j", async (url) => {
    vi.stubEnv("EDGE_CONFIG", "configurado");
    vi.mocked(get).mockResolvedValue(url);
    expect(await visit()).toBe(fallback);
  });
});
